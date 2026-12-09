"""Choose the meals and resolve where each portion will be cooked."""

from __future__ import annotations

import re
from collections import Counter
from datetime import date, timedelta

FRESH_ONLY = re.compile(r"\b(?:raw|sashimi|sushi|nigiri|ceviche|tartare|carpaccio|pok[eé]|salad)\b", re.I)
PROTEINS = {
    "seafood": r"\b(?:fish|salmon|tuna|prawn|shrimp|cod)\w*\b",
    "poultry": r"\b(?:chicken|turkey|duck)\b",
    "meat": r"\b(?:beef|pork|lamb|steak|veal|sausage)\b",
    "plant": r"\b(?:tofu|tempeh|chickpea|lentil|kidney bean|black bean)\w*\b",
    "eggs": r"\beggs?\b",
}


def can_prep(recipe: dict) -> bool:
    if ("fresh_only" in recipe.get("tags", ()) or FRESH_ONLY.search(recipe["name"])
            or recipe.get("dish_type") == "salad"):
        return False
    return recipe.get("dish_type") in ("main", "soup") or (
        not recipe.get("dish_type") and recipe.get("category") in ("lunch", "dinner")
    )


def _protein(recipe: dict) -> str:
    text = " ".join([recipe["name"], *recipe.get("ingredient_names", [])]).casefold()
    return next((family for family, pattern in PROTEINS.items() if re.search(pattern, text)), "")


def _is_soup(recipe: dict) -> bool:
    return recipe.get("dish_type") == "soup" or "soup" in recipe["name"].casefold()


def _rank(candidates: list[dict], rows: list[dict], day: str, kind: str) -> list[dict]:
    used = Counter(row["recipe"]["id"] for row in rows if not row.get("leftover_of"))
    dinner_used = Counter(row["recipe"]["id"] for row in rows if row["kind"] == "dinner")
    soup_count = sum(_is_soup(row["recipe"]) for row in rows if row["kind"] == kind)
    proteins = Counter(_protein(row["recipe"]) for row in rows if row["kind"] == kind)
    same_day = {row["recipe"]["id"] for row in rows if row["date"] == day}
    ordinal = date.fromisoformat(day).toordinal()
    adjacent = {
        row["recipe"]["id"] for row in rows if abs(date.fromisoformat(row["date"]).toordinal() - ordinal) == 1
    }

    def score(recipe):
        recipe_id = recipe["id"]
        group = _protein(recipe)
        return (
            recipe_id in same_day,
            dinner_used[recipe_id] if kind == "dinner" else used[recipe_id],
            recipe_id in adjacent,
            _is_soup(recipe) and soup_count > 0,
            proteins[group] if group else 0,
            recipe.get("category") != kind,
            -len(recipe.get("seasonal_matches", [])),
        )

    return sorted(candidates, key=score)


def build_week(
    start: date, candidates: list[dict], kinds: list[str], prep_date: date | None,
    *, leftovers: bool = False, locked: list[dict] | None = None,
) -> list[dict]:
    """Fill dinner first, then add lunches and a few explicit next-day leftovers."""
    days = [(start + timedelta(days=offset)).isoformat() for offset in range(7)]
    rows = {row["key"]: row.copy() for row in locked or []}

    def add(day, kind, recipe, leftover_of=None):
        key = f"{day}:{kind}"
        rows[key] = {
            "key": key, "date": day, "kind": kind, "recipe": recipe,
            "leftover_of": leftover_of, "prep": False,
        }

    if "dinner" in kinds:
        for day in days:
            if f"{day}:dinner" not in rows:
                add(day, "dinner", _rank(candidates, list(rows.values()), day, "dinner")[0])

    if "lunch" in kinds:
        for index, day in enumerate(days):
            if f"{day}:lunch" in rows:
                continue
            source = rows.get(f"{days[index - 1]}:dinner") if index in (1, 3, 5) else None
            dinner = rows.get(f"{day}:dinner")
            if (
                leftovers and source and can_prep(source["recipe"])
                and (not dinner or source["recipe"]["id"] != dinner["recipe"]["id"])
            ):
                add(day, "lunch", source["recipe"], source["key"])
            else:
                add(day, "lunch", _rank(candidates, list(rows.values()), day, "lunch")[0])

    ordered = sorted(rows.values(), key=lambda row: (row["date"], row["kind"] != "lunch"))
    ordered = resolve_leftovers(ordered)
    return assign_prep(ordered, prep_date)


def resolve_leftovers(rows: list[dict]) -> list[dict]:
    """Keep the dish and cook it separately if its source meal was removed or changed."""
    by_key = {row["key"]: row for row in rows}
    resolved = []
    for row in rows:
        source = by_key.get(row.get("leftover_of"))
        if row.get("leftover_of") and (not source or source["recipe"]["id"] != row["recipe"]["id"]):
            row = {**row, "leftover_of": None, "prep": False}
        resolved.append(row)
    return resolved


def assign_prep(rows: list[dict], prep_date: date | None) -> list[dict]:
    """Keep the cook-up small and leave later meals to be cooked on their day."""
    selected = set()
    if prep_date:
        dependents = {row["leftover_of"]: date.fromisoformat(row["date"]) for row in rows if row.get("leftover_of")}
        candidates = sorted(rows, key=lambda row: (row["date"], row["kind"] != "dinner"))
        for row in candidates:
            day = date.fromisoformat(row["date"])
            last_use = dependents.get(row["key"], day)
            if (
                not row.get("leftover_of") and can_prep(row["recipe"])
                and 0 <= (day - prep_date).days <= (last_use - prep_date).days <= 2
            ):
                selected.add(row["key"])
                if len(selected) == 2:
                    break
    return [{**row, "prep": row["key"] in selected} for row in rows]


def alternatives(candidates: list[dict], rows: list[dict], target: dict) -> list[dict]:
    """Choose available one-slot alternatives using the rest of the draft as context."""
    same_day = {
        row["recipe"]["id"] for row in rows if row["date"] == target["date"]
    }
    choices = [recipe for recipe in candidates if recipe["id"] not in same_day]
    return _rank(choices, [row for row in rows if row["key"] != target["key"]], target["date"], target["kind"])[:3]


def cooking_allocation(rows: list[dict]) -> tuple[dict[str, list[dict]], Counter[str]]:
    """Group meals under their cook and count the portions made in the cook-up."""
    by_key = {row["key"]: row for row in rows}
    dependents: dict[str, list[dict]] = {key: [] for key in by_key}
    prep: Counter[str] = Counter()
    for row in rows:
        source = by_key[row["leftover_of"]] if row.get("leftover_of") else row
        if source is not row:
            dependents[source["key"]].append(row)
        if source["prep"]:
            prep[row["recipe"]["id"]] += 1
    return dependents, prep

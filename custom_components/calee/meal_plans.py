"""Weekly recipe drafts and shared calendar publishing."""

from __future__ import annotations

import asyncio
import hashlib
import json
import re
from collections import Counter, defaultdict
from datetime import date, datetime, time, timedelta
from time import monotonic
from uuid import uuid4
from zoneinfo import ZoneInfo

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store

from .recipes import RecipeLibrary, RecipeRateLimited
from .seasonal_food import SeasonalProduce

SOURCE = "calee_meal_plan"
MEAL_TIMES = {"lunch": time(12, 0), "dinner": time(18, 0)}


def build_week(start: date, recipes: list[dict], kinds: list[str], batch: bool) -> list[dict]:
    """Assign a dish to every meal, reusing a few batches if prep is on."""
    count = min(len(recipes), 4 if batch else 7)
    return [
        {
            "date": (start + timedelta(days=day)).isoformat(),
            "kind": kind,
            "recipe": recipes[((day // 2 if batch else day * len(kinds)) + index * ((count + 1) // 2 if batch else 1)) % count],
        }
        for day in range(7)
        for index, kind in enumerate(kinds)
    ]


def grocery_items(recipes: dict[str, dict], portions: Counter[str], group_size: int) -> list[dict]:
    """Scale by servings and combine matching units without guessing conversions."""
    rows = defaultdict(list)
    for recipe_id, count in portions.items():
        recipe = recipes[recipe_id]
        servings = recipe.get("servings")
        factor = (count * group_size) / servings if servings else count
        for ingredient in recipe["ingredients"]:
            rows[ingredient["name"].casefold()].append((ingredient, factor))

    result = []
    for group in rows.values():
        name = group[0][0]["name"]
        units = {item["unit"].lower() for item, _ in group}
        measured = len(units) == 1 and all(item["quantity"] is not None for item, _ in group)
        if measured:
            qty = round(sum(item["quantity"] * factor for item, factor in group), 4)
            unit = next(iter(units))
            unit = {"l": "L", "ml": "mL"}.get(unit, unit)
            note = ""
        else:
            qty, unit = 1, ""
            amounts = [
                f"{item['quantity'] * factor:.4g} {item['unit']}".strip()
                if item["quantity"] is not None else
                "to taste" if item["unit"] == "to_taste" else "amount unspecified"
                for item, factor in group
            ]
            note = " · " + " + ".join(amounts)
        result.append({"title": name, "quantity": qty or 0.0001, "unit": unit, "note": note})
    return sorted(result, key=lambda item: item["title"].casefold())


def _recipe_link(recipe: dict) -> str:
    return recipe.get("attribution", {}).get("url", "")


class MealPlanner:
    """Keep private drafts separate from a household's published calendar events."""

    def __init__(self, recipes: RecipeLibrary, guide_store: Store) -> None:
        self.recipes = recipes
        self._guide_store = guide_store
        self._drafts: dict[str, dict] = {}
        self._choices: dict[tuple[str, str, str, str], tuple[float, list[dict]]] = {}
        self._lock = asyncio.Lock()
        self._catalog_lock = asyncio.Lock()

    async def draft(self, user_id: str, options: dict, *, produce: SeasonalProduce | None = None) -> dict:
        kinds = [kind for kind in MEAL_TIMES if options[kind]]
        if not kinds:
            raise HomeAssistantError("Choose lunch, dinner, or both.")
        start, prep = options["start"], options["prep_date"]
        if prep and prep > start:
            raise HomeAssistantError("Choose a prep day on or before the first day of the plan.")
        if start.year > 9998:
            raise HomeAssistantError("Choose an earlier week.")
        key = (options["cuisine"], options["goal"], options.get("complexity", ""), produce.season if produce else "")
        async with self._catalog_lock:
            cached = self._choices.get(key)
            if cached and monotonic() < cached[0]:
                choices = cached[1]
            else:
                choices = await self.recipes.search(
                    "", cuisine=key[0], goal=key[1], complexity=key[2], suggestions=True, produce=produce,
                )
                choices = [recipe for recipe in choices if recipe.get("category") in ("lunch", "dinner")]
                self._choices[key] = (monotonic() + 300, choices)
        if not choices:
            raise HomeAssistantError("No matching lunch or dinner was found in the recipes checked. Try different filters.")
        if prep:
            choices = sorted(choices, key=lambda recipe: (
                recipe.get("dish_type") not in ("main", "soup"),
                -len(recipe.get("seasonal_matches", [])),
                not recipe.get("servings") or recipe["servings"] < 2,
            ))
        if prep and produce and choices[0].get("seasonal_matches"):
            # Prefer overlap with the first dish so produce can be shared.
            first, *rest = choices
            cooked = set(first["seasonal_matches"])
            rest.sort(key=lambda recipe: (
                recipe.get("dish_type") not in ("main", "soup"),
                -len(cooked.intersection(recipe.get("seasonal_matches", []))),
            ))
            choices = [first, *rest]
        rotate = options["variation"] % len(choices)
        rows = build_week(start, choices[rotate:] + choices[:rotate], kinds, bool(prep))
        for row in rows:
            row["key"] = f"{row['date']}:{row['kind']}"
        draft_id = uuid4().hex
        if len(self._drafts) >= 32:
            self._drafts.pop(next(iter(self._drafts)))
        self._drafts[draft_id] = {
            "user": user_id, "rows": rows, "options": options, "written": {},
        }
        return {
            "id": draft_id,
            "rows": [
                {
                    "date": row["date"], "kind": row["kind"], "key": row["key"],
                    "title": row["recipe"]["name"], "url": _recipe_link(row["recipe"]),
                    "complexity": row["recipe"].get("complexity"),
                    "seasonal_matches": row["recipe"].get("seasonal_matches", []),
                }
                for row in rows
            ],
        }

    async def cooking_guide(self, event) -> dict:
        """Resolve published references and recognise the previous note format."""
        guides = await self._guide_store.async_load() or {}
        guide = guides.get(event.external_id)
        if guide:
            snapshots = guides.get("snapshots", {})
            dishes = []
            for ref in guide["dishes"]:
                recipe = snapshots.get(ref.get("snapshot")) or await self.recipes.get(ref["recipe_id"])
                dishes.append({"recipe": recipe, "portions": ref["portions"]})
            return {"mode": guide["mode"], "dishes": dishes}

        prep = (event.external_id or "").endswith("|prep")
        note = event.note or ""
        mode = "prep" if prep else "serve" if "portions from meal prep on" in note else "cook"
        if prep:
            matches = re.findall(r"^(\d+) servings · ([^\n]+)\n(https://\S+)$", note, re.MULTILINE)
        else:
            portions = re.search(r"\b(\d+) portions\b", note)
            link = re.search(r"^Original recipe: (https://\S+)$", note, re.MULTILINE)
            name = event.title.partition(" · ")[2]
            matches = [(portions[1], name, link[1])] if portions and name and link else []
        dishes = []
        for quantity, name, link in matches[:7]:
            # Search by name and verify the original source link before loading a method.
            rows = await self.recipes.search(name[:160])
            recipe = next((row for row in rows if _recipe_link(row) == link), None)
            if recipe:
                dishes.append({"recipe": await self.recipes.get(recipe["id"]), "portions": int(quantity)})
        return {"mode": mode, "dishes": dishes}

    async def publish(
        self, api, store, user_id: str, draft_id: str, keys: list[str],
        calendar, shopping, zone: ZoneInfo,
    ) -> dict:
        async with self._lock:
            draft = self._drafts.get(draft_id)
            if not draft or draft["user"] != user_id:
                raise HomeAssistantError("This draft has expired. Generate a new plan.")
            if draft.get("receipt"):
                return draft["receipt"]
            selected = set(keys)
            selection = [row for row in draft["rows"] if row["key"] in selected]
            if not selection or len(selection) != len(selected):
                raise HomeAssistantError("Select at least one meal from this draft.")
            opts = draft["options"]
            signature = (calendar.id, shopping.id if shopping else None, frozenset(selected))
            if draft.get("target", signature) != signature:
                raise HomeAssistantError("Retry with the original meals and destinations.")
            draft["target"] = signature
            kept = []
            pending = []
            for row in selection:
                token = f"{calendar.id}|{row['key']}"
                existing = store.find_event_by_source(SOURCE, token)
                if existing and not existing.deleted_at and draft["written"].get(token) != existing.id:
                    kept.append(row)
                else:
                    pending.append(row)

            portions = Counter(row["recipe"]["id"] for row in pending)
            detail = {}
            groceries = []
            if shopping:
                # Fetch one detail per dish. If a fetch fails no calendar writes have happened.
                retry_available = True
                for recipe_id in portions:
                    try:
                        detail[recipe_id] = await self.recipes.get(recipe_id)
                    except RecipeRateLimited:
                        if not retry_available:
                            raise
                        retry_available = False
                        await asyncio.sleep(10)
                        detail[recipe_id] = await self.recipes.get(recipe_id)
                groceries = grocery_items(detail, portions, opts["portions"])

            prep_token = f"{calendar.id}|{opts['start']}|prep"
            references = {
                f"{calendar.id}|{row['key']}": {
                    "mode": "serve" if opts["prep_date"] else "cook",
                    "dishes": [{"recipe_id": row["recipe"]["id"], "portions": opts["portions"]}],
                }
                for row in pending
            }
            existing_prep = store.find_event_by_source(SOURCE, prep_token)
            if opts["prep_date"] and pending and (not existing_prep or existing_prep.deleted_at):
                references[prep_token] = {
                    "mode": "prep",
                    "dishes": [
                        {"recipe_id": rid, "portions": count * opts["portions"]}
                        for rid, count in portions.items()
                    ],
                }
            if references:
                # Persist first: an interrupted event write can safely reuse the same external ID.
                guides = await self._guide_store.async_load() or {}
                snapshots = dict(guides.get("snapshots", {}))
                versions = {}
                for row in pending:
                    rid = row["recipe"]["id"]
                    if rid in versions:
                        continue
                    recipe = detail.get(rid) or row["recipe"]
                    if "steps" not in recipe:
                        recipe = await self.recipes.cached_detail(rid)
                    versions[rid] = None
                    if recipe and "steps" in recipe:
                        snapshot = {k: v for k, v in recipe.items() if k != "seasonal_matches"}
                        encoded = json.dumps(snapshot, sort_keys=True, separators=(",", ":"))
                        version = hashlib.sha256(encoded.encode()).hexdigest()
                        snapshots[version] = snapshot
                        versions[rid] = version
                for guide in references.values():
                    for ref in guide["dishes"]:
                        if version := versions[ref["recipe_id"]]:
                            ref["snapshot"] = version
                await self._guide_store.async_save({**guides, **references, "snapshots": snapshots})

            async def add_event(token, title, day, at, minutes, note):
                existing = store.find_event_by_source(SOURCE, token)
                if existing and not existing.deleted_at:
                    return
                begins = datetime.combine(day, at, zone)
                event = await api.async_upsert_shift(
                    calendar_id=calendar.id, external_id=token, source=SOURCE, title=title,
                    start=begins.isoformat(), end=(begins + timedelta(minutes=minutes)).isoformat(),
                    note=note, user_id=user_id,
                )
                draft["written"][token] = event.id

            if opts["prep_date"] and pending:
                dishes = {row["recipe"]["id"]: row["recipe"] for row in pending}
                lines = [
                    f"{portions[rid] * opts['portions']} servings · {recipe['name']}\n{_recipe_link(recipe)}".strip()
                    for rid, recipe in dishes.items()
                ]
                await add_event(
                    prep_token, "Meal prep for the week",
                    opts["prep_date"], opts["prep_time"], opts["prep_minutes"],
                    "\n\n".join(lines) + "\n\nPortion the meals and freeze suitable dishes for later in the week. "
                    "Check the storage guidance for each recipe.",
                )

            for row in pending:
                recipe = row["recipe"]
                kind = row["kind"]
                cook = not opts["prep_date"]
                title = f"{kind.title()} · {recipe['name']}"
                note = (
                    f"Cook and serve {opts['portions']} portions." if cook else
                    f"{opts['portions']} portions from meal prep on {opts['prep_date']:%a %d %b}."
                )
                if _recipe_link(recipe):
                    note += f"\n\nOriginal recipe: {_recipe_link(recipe)}"
                minutes = min(240, max(30, round(recipe.get("minutes") or 30))) if cook else 30
                await add_event(
                    f"{calendar.id}|{row['key']}", title, date.fromisoformat(row["date"]),
                    opts[f"{kind}_time"], minutes, note,
                )

            added = existing_items = 0
            if shopping:
                marker = f"Meal plan {opts['start']}"
                marked = {
                    task.title.casefold()
                    for task in store.get_active_tasks(list_id=shopping.id)
                    if task.note.startswith(marker)
                }
                for item in groceries:
                    if item["title"].casefold() in marked:
                        continue
                    task = await api.async_add_task(
                        list_id=shopping.id, title=item["title"], quantity=item["quantity"],
                        unit=item["unit"], note=marker + item["note"], user_id=user_id,
                        merge_existing=False,
                    )
                    if getattr(task, "_already_on_list", False):
                        existing_items += 1
                    else:
                        added += 1
            receipt = {
                "meals_added": sum(f"{calendar.id}|{row['key']}" in draft["written"] for row in selection),
                "meals_kept": len(kept), "prep_added": prep_token in draft["written"],
                "groceries_added": added, "groceries_already_on_list": existing_items,
            }
            draft["receipt"] = receipt
            return receipt

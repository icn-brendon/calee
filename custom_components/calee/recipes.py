"""Local recipe catalogue, legacy lookups and saved household recipes."""

from __future__ import annotations

import asyncio
import gzip
import json
import math
import re
import unicodedata
from collections import Counter, deque
from functools import lru_cache
from pathlib import Path
from time import monotonic
from typing import Any
from urllib.parse import urlsplit

from aiohttp import ClientError, ClientTimeout
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .recipe_method import COMPLEXITIES, estimate_complexity
from .seasonal_food import SeasonalProduce

BASE_URL = "https://recipes.airon.app/v1/recipes"
CHANGE_EVENT = "calee_changed"
USER_AGENT = "Calee/2026.11 (https://github.com/icn-brendon/calee)"
RECIPE_CUISINES = {
    "asian": ("chinese", "filipino", "indian", "indonesian", "japanese", "korean", "malaysian", "singaporean", "thai", "vietnamese"),
    "japanese": ("japanese",),
    "italian": ("italian",),
    "mexican": ("mexican",),
    "mediterranean": ("greek", "italian", "middle_eastern", "portuguese", "spanish", "turkish"),
}
RECIPE_GOALS = ("high_protein", "quick", "vegetarian", "budget")
QUICK_MINUTES = 30
SUGGESTION_LIMIT = 8
CATALOGUE_PATH = Path(__file__).with_name("recipe_data") / "catalogue.json.gz"
MAFF_CREDIT = "Japan Ministry of Agriculture, Forestry and Fisheries"


class RecipeRateLimited(HomeAssistantError):
    """The legacy recipe service's rate limit was reached."""


def _positive_number(value: Any) -> bool:
    return type(value) in (int, float) and math.isfinite(value) and value > 0


def _https_url(value: Any) -> str:
    if not isinstance(value, str):
        return ""
    try:
        url = urlsplit(value)
        return value if url.scheme == "https" and url.hostname and not url.username else ""
    except ValueError:
        return ""


def _object(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def normalize_recipe(data: dict[str, Any]) -> dict[str, Any]:
    """Take the fields Calee renders or needs for the shopping list."""
    if not isinstance(data.get("name"), str) or not data["name"].strip():
        raise HomeAssistantError("This recipe has no name.")

    credit = _object(data.get("attribution"))
    photo = _object(data.get("photo"))
    minutes = _object(data.get("time_min")).get("total")
    tags = data.get("tags")
    names = data.get("ingredient_names")
    aliases = data.get("aliases")
    reference = data.get("reference") is True
    ingredients = []
    source_ingredients = data.get("ingredients")
    for item in source_ingredients if isinstance(source_ingredients, list) else []:
        if not isinstance(item, dict) or not isinstance(item.get("name"), str):
            continue
        name = item["name"].strip()
        if not name:
            continue
        amount = item.get("qty")
        unit = item.get("unit")
        ingredients.append({
            "name": name,
            "quantity": amount if _positive_number(amount) else None,
            "unit": unit if isinstance(unit, str) else "",
        })

    raw_steps = data.get("steps")
    steps = [item.strip() for item in raw_steps if isinstance(item, str) and item.strip()] if isinstance(raw_steps, list) else []
    complexity = estimate_complexity(steps, ingredients)
    if data.get("difficulty") in COMPLEXITIES and complexity["level"] != "unrated":
        complexity = {"level": data["difficulty"], "reason": "Difficulty supplied by UniTools."}
    return {
        "steps": steps,
        "complexity": complexity,
        "id": data["id"],
        "name": data["name"].strip(),
        "summary": data.get("summary") or "",
        "category": data.get("category") or "",
        "dish_type": data.get("dish_type") or "",
        "cuisine": data.get("cuisine") or "",
        "aliases": [item for item in aliases if isinstance(item, str)] if isinstance(aliases, list) else [],
        "region": data.get("region") or "",
        "reference": reference,
        "tags": [tag for tag in tags if isinstance(tag, str)] if isinstance(tags, list) else [],
        "servings": data.get("servings") if _positive_number(data.get("servings")) else None,
        "minutes": minutes if _positive_number(minutes) else None,
        "ingredients": ingredients,
        "ingredient_names": [name for name in names if isinstance(name, str)]
        if isinstance(names, list) else [item["name"] for item in ingredients],
        "photo": {
            "url": _https_url(photo.get("url")),
            "credit": photo.get("credit") or photo.get("author") or "",
            "license": photo.get("license") or "",
            "illustration": photo.get("ai_generated") is True,
            **{
                key: url for key in ("source_url", "license_url")
                if (url := _https_url(photo.get(key)))
            },
        },
        "attribution": {
            "credit": credit.get("credit") or credit.get("title") or "Open Recipe Corpus",
            "url": _https_url(credit.get("url")),
            "revision_url": _https_url(credit.get("revision_url")),
            "history_url": _https_url(credit.get("history_url")),
            "license": credit.get("license") or ("" if reference else "CC BY-SA 4.0"),
            "license_url": _https_url(credit.get("license_url")) or (
                "" if reference else "https://creativecommons.org/licenses/by-sa/4.0/"
            ),
            "changes": credit.get("changes") or "",
            "translated": bool(credit.get("machine_translated") or data.get("machine_translated")),
        },
    }


def _matches_goal(recipe: dict[str, Any], goal: str) -> bool:
    if goal == "quick":
        minutes = recipe["minutes"]
        return minutes is not None and minutes <= QUICK_MINUTES
    return not goal or goal in recipe["tags"]


def _fold(text: str) -> str:
    return "".join(char for char in unicodedata.normalize("NFKD", text.casefold()) if not unicodedata.combining(char))


@lru_cache(maxsize=1)
def _read_catalogue() -> dict[str, dict]:
    with gzip.open(CATALOGUE_PATH, "rt", encoding="utf-8") as stream:
        rows = json.load(stream)
    rows.extend(json.loads(CATALOGUE_PATH.with_name("japanese-recipes.json").read_text(encoding="utf-8")))
    weeknight = json.loads(CATALOGUE_PATH.with_name("japanese-weeknight.json").read_text(encoding="utf-8"))
    rows.extend(weeknight)
    upgraded = {row["id"] for row in weeknight}
    references = json.loads(CATALOGUE_PATH.with_name("japanese-references.json").read_text(encoding="utf-8"))
    rows.extend({
        **row, "reference": True, "cuisine": "japanese",
        "attribution": {"credit": row.get("credit", MAFF_CREDIT), "url": row["url"]},
    } for row in references if row["id"] not in upgraded)
    catalogue = {row["id"]: normalize_recipe(row) for row in rows}
    if len(catalogue) != len(rows):
        raise ValueError("Duplicate recipe IDs in the local catalogue")
    return catalogue


def _top_suggestions(
    recipes: list[dict[str, Any]], produce: SeasonalProduce | None, limit: int,
    *, prefer_weeknight: bool = False,
) -> list[dict[str, Any]]:
    """Feature photographed mains with seasonal ingredients and vary cuisines."""
    if produce:
        recipes = [
            {**recipe, "seasonal_matches": produce.matches(recipe["ingredient_names"])}
            for recipe in recipes
        ]

    def quality(recipe):
        return (
            recipe["category"] not in ("dinner", "lunch"),
            recipe["dish_type"] != "main",
            prefer_weeknight and "modern_japanese" not in recipe["tags"],
            not recipe["photo"]["url"] or recipe["photo"]["illustration"],
            not recipe.get("seasonal_matches"),
            recipe["minutes"] is None or recipe["minutes"] > 60,
        )

    ranked = sorted(recipes, key=lambda recipe: (
        quality(recipe), -len(recipe.get("seasonal_matches", [])), recipe["name"].casefold(),
    ))
    cuisine_count = Counter()
    featured = []
    names = set()
    for recipe in ranked:
        title = _fold(recipe["name"])
        if title in names:
            continue
        names.add(title)
        group = (quality(recipe), recipe["cuisine"])
        featured.append((group[0], cuisine_count[group], recipe))
        cuisine_count[group] += 1
    featured.sort(key=lambda result: result[:2])
    return [row for _, _, row in featured[:limit]]


class RecipeLibrary:
    """Keep favourites usable when the public recipe service is offline."""

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.hass = hass
        self._storage: Store[dict[str, dict]] = Store(hass, 1, f"calee.recipes.{entry_id}")
        self._lock = asyncio.Lock()
        self._favourites: dict[str, dict] | None = None
        self._opened: dict[str, dict] = {}
        self._detail_lock = asyncio.Lock()
        self._rate_lock = asyncio.Lock()
        self._starts: deque[float] = deque()
        self._catalogue: dict[str, dict] | None = None
        self._catalogue_lock = asyncio.Lock()

    async def _request(self, url: str, params: dict[str, str]) -> dict[str, Any]:
        async with self._rate_lock:
            if len(self._starts) == 10:
                await asyncio.sleep(max(0, self._starts[0] + 10.1 - monotonic()))
                self._starts.popleft()
            self._starts.append(monotonic())
        session = async_get_clientsession(self.hass)
        try:
            async with session.get(
                url,
                params={"lang": "en", **params},
                headers={"User-Agent": USER_AGENT, "Accept": "application/json"},
                timeout=ClientTimeout(total=8),
                allow_redirects=False,
            ) as response:
                if response.status == 429:
                    raise RecipeRateLimited("Recipe search is busy. Try again in a few seconds.")
                if response.status == 404:
                    raise HomeAssistantError("That recipe is no longer available.")
                response.raise_for_status()
                payload = await response.json() if response.status == 200 else None
                if not isinstance(payload, dict):
                    raise HomeAssistantError("The open recipe catalog returned an unexpected response.")
                return payload
        except (ClientError, TimeoutError, ValueError) as err:
            raise HomeAssistantError("Could not reach the open recipe catalog. Try again.") from err

    async def _catalogue_records(self) -> dict[str, dict]:
        async with self._catalogue_lock:
            if self._catalogue is None:
                try:
                    self._catalogue = await self.hass.async_add_executor_job(_read_catalogue)
                except (OSError, ValueError) as error:
                    raise HomeAssistantError("Could not read Calee's local recipe catalogue.") from error
            return self._catalogue

    async def search(
        self, query: str, *, cuisine: str = "", goal: str = "", complexity: str = "", suggestions: bool = False,
        produce: SeasonalProduce | None = None, suggestion_limit: int = SUGGESTION_LIMIT, result_limit: int = 12,
        meal_plan: bool = False, collection: str = "all",
    ) -> list[dict[str, Any]]:
        """Search all bundled recipes before selecting visible results."""
        catalogue = await self._catalogue_records()
        query = _fold(query.strip())
        words = query.split()
        cuisines = RECIPE_CUISINES.get(cuisine, ())
        matches = []
        for recipe in catalogue.values():
            if (cuisines and recipe["cuisine"] not in cuisines) or not _matches_goal(recipe, goal):
                continue
            if collection == "cook" and (recipe["reference"] or not recipe["steps"] or not recipe["ingredients"]):
                continue
            if collection == "external" and not recipe["reference"]:
                continue
            if recipe["reference"] and (meal_plan or complexity or (suggestions and cuisine != "japanese")):
                continue
            if complexity and recipe["complexity"]["level"] != complexity:
                continue
            if meal_plan and (recipe["category"] not in ("lunch", "dinner") or not recipe["servings"]
                              or recipe["complexity"]["level"] == "unrated"):
                continue
            if words:
                title = _fold(recipe["name"])
                aliases = [_fold(alias) for alias in recipe["aliases"]]
                searchable = " ".join((title, *aliases, _fold(recipe["region"]),
                                       *(_fold(name) for name in recipe["ingredient_names"])))
                if not all(word in searchable for word in words):
                    continue
                priority = (
                    query not in (title, *aliases), query not in title,
                    recipe["reference"], not bool(recipe["photo"]["url"]), title,
                )
            else:
                priority = (recipe["name"].casefold(),)
            matches.append((priority, recipe))
        if suggestions:
            return _top_suggestions(
                [recipe for _, recipe in matches], produce, suggestion_limit,
                prefer_weeknight=cuisine == "japanese" and collection == "cook",
            )
        matches.sort(key=lambda match: match[0])
        return [recipe for _, recipe in matches[:result_limit]]

    async def cached_detail(self, recipe_id: str) -> dict | None:
        """Return a known detail without contacting the catalogue."""
        if recipe_id in self._opened:
            return self._opened[recipe_id]
        async with self._lock:
            saved = (await self._load()).get(recipe_id)
        if saved and "steps" in saved:
            return saved
        return (await self._catalogue_records()).get(recipe_id)

    async def get(self, recipe_id: str) -> dict[str, Any]:
        if not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9:_-]{0,120}", recipe_id):
            raise HomeAssistantError("Invalid recipe ID.")
        async with self._detail_lock:
            async with self._lock:
                saved = (await self._load()).get(recipe_id)
            if saved and not saved.get("reference") and "steps" in saved and "complexity" in saved:
                return saved
            if recipe_id in self._opened:
                return self._opened[recipe_id]
            try:
                local = (await self._catalogue_records()).get(recipe_id)
                if local is not None and (saved is None or local.get("reference")):
                    return local
                if local is not None:
                    recipe = local
                else:
                    recipe = await self._legacy_recipe(recipe_id)
            except HomeAssistantError:
                if not saved:
                    raise
                return saved
            if saved:
                async with self._lock:
                    favourites = dict(await self._load())
                    if recipe_id in favourites:
                        favourites[recipe_id] = recipe
                        await self._storage.async_save(favourites)
                        self._favourites = favourites
            if len(self._opened) >= 32:
                self._opened.pop(next(iter(self._opened)))
            self._opened[recipe_id] = recipe
            return recipe

    async def _legacy_recipe(self, recipe_id: str) -> dict:
        if recipe_id.startswith(("unitools:", "jp:", "jp-reference:", "maff:")):
            raise HomeAssistantError("That recipe is no longer available.")
        payload = await self._request(f"{BASE_URL}/{recipe_id}", {})
        source = _object(payload.get("recipe"))
        if source.get("id") != recipe_id:
            raise HomeAssistantError("The legacy recipe service returned an unexpected recipe.")
        return normalize_recipe(source)

    async def _load(self) -> dict[str, dict]:
        if self._favourites is None:
            self._favourites = await self._storage.async_load() or {}
        return self._favourites

    async def favourites(self) -> list[dict[str, Any]]:
        async with self._lock:
            favourites = list((await self._load()).values())
        if any(recipe.get("reference") for recipe in favourites):
            try:
                catalogue = await self._catalogue_records()
                favourites = [
                    catalogue.get(recipe["id"], recipe) if recipe.get("reference") else recipe
                    for recipe in favourites
                ]
            except HomeAssistantError:
                pass
        return sorted(favourites, key=lambda recipe: recipe["name"].casefold())

    async def set_favourite(self, recipe_id: str, selected: bool) -> None:
        recipe = await self.get(recipe_id) if selected else None
        async with self._lock:
            favourites = dict(await self._load())
            if recipe is not None:
                favourites[recipe_id] = recipe
            else:
                favourites.pop(recipe_id, None)
            await self._storage.async_save(favourites)
            self._favourites = favourites
        self.hass.bus.async_fire(CHANGE_EVENT, {
            "action": "update", "resource_type": "recipe", "resource_id": recipe_id,
        })

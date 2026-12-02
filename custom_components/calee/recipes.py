"""Open Recipe Corpus client and saved household recipes."""

from __future__ import annotations

import asyncio
import math
import re
from collections import deque
from time import monotonic
from typing import Any
from urllib.parse import urlsplit

from aiohttp import ClientError, ClientTimeout
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .recipe_method import estimate_complexity
from .seasonal_food import SeasonalProduce

BASE_URL = "https://recipes.airon.app/v1/recipes"
CHANGE_EVENT = "calee_changed"
USER_AGENT = "Calee/2026.11 (https://github.com/icn-brendon/calee)"
RECIPE_CUISINES = {
    "asian": ("chinese", "indian", "japanese", "korean", "thai"),
    "italian": ("italian",),
    "mexican": ("mexican",),
    "mediterranean": ("greek", "italian", "middle_eastern", "spanish"),
}
RECIPE_GOALS = ("high_protein", "quick", "vegetarian", "budget")
QUICK_MINUTES = 30
CUISINE_CACHE_SECONDS = 300


class RecipeRateLimited(HomeAssistantError):
    """The public catalogue's rate limit was reached."""
SUGGESTION_LIMIT = 8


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
    return {
        "steps": steps,
        "complexity": estimate_complexity(steps, ingredients),
        "id": data["id"],
        "name": data["name"].strip(),
        "summary": data.get("summary") or "",
        "category": data.get("category") or "",
        "dish_type": data.get("dish_type") or "",
        "cuisine": data.get("cuisine") or "",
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
        },
        "attribution": {
            "credit": credit.get("credit") or credit.get("title") or "Open Recipe Corpus",
            "url": _https_url(credit.get("url")),
            "revision_url": _https_url(credit.get("revision_url")),
            "history_url": _https_url(credit.get("history_url")),
            "license": credit.get("license") or "CC BY-SA 4.0",
            "license_url": _https_url(credit.get("license_url")) or "https://creativecommons.org/licenses/by-sa/4.0/",
            "changes": credit.get("changes") or "",
            "translated": bool(credit.get("machine_translated") or data.get("machine_translated")),
        },
    }


def _matches_goal(recipe: dict[str, Any], goal: str) -> bool:
    if goal == "quick":
        minutes = recipe["minutes"]
        return minutes is not None and minutes <= QUICK_MINUTES
    return not goal or goal in recipe["tags"]


def _top_suggestions(
    recipes: list[dict[str, Any]], produce: SeasonalProduce | None = None, limit: int = SUGGESTION_LIMIT,
) -> list[dict[str, Any]]:
    """Prioritise meals and spread the picks across different cuisines."""
    if produce:
        recipes = [
            {**recipe, "seasonal_matches": produce.matches(recipe.get("ingredient_names", []))}
            for recipe in recipes
        ]
    ranked = sorted(
        recipes,
        key=lambda recipe: (
            recipe["category"] not in ("dinner", "lunch"),
            -len(recipe.get("seasonal_matches", [])),
            not bool(recipe["photo"]["url"]),
            recipe["minutes"] is None,
            (recipe["minutes"] or 0) > 60,
        ),
    )
    first_by_cuisine = {}
    for recipe in ranked:
        first_by_cuisine.setdefault(recipe["cuisine"], recipe)
    featured = {recipe["id"] for recipe in first_by_cuisine.values()}
    picks = [*first_by_cuisine.values(), *(recipe for recipe in ranked if recipe["id"] not in featured)]
    if produce:
        # Preserve variety among matched (and unmatched) meals without
        # giving a marginal cuisine pick more weight than seasonal matches.
        picks.sort(key=lambda recipe: (
            recipe["category"] not in ("dinner", "lunch"),
            not recipe["seasonal_matches"],
        ))
    return picks[:limit]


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
        self._cuisine_lock = asyncio.Lock()
        self._cuisine_cache: dict[tuple[str, str], tuple[float, list[dict[str, Any]]]] = {}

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

    async def _search_page(self, params: dict[str, str]) -> tuple[list[dict[str, Any]], str | None]:
        payload = await self._request(BASE_URL, params)
        results = payload.get("results")
        if not isinstance(results, list):
            raise HomeAssistantError("The open recipe catalog returned an unexpected response.")
        recipes = [
            normalize_recipe(item)
            for item in results
            if isinstance(item, dict) and isinstance(item.get("id"), str)
            and isinstance(item.get("name"), str) and item["name"].strip()
        ]
        # The list endpoint omits the method. A missing method here tells us
        # nothing about the difficulty of the full recipe.
        for recipe in recipes:
            recipe.pop("steps")
            recipe.pop("complexity")
        cursor = payload.get("next_cursor")
        return recipes, cursor if isinstance(cursor, str) else None

    async def _cuisine_results(self, cuisine: str, query: str) -> list[dict[str, Any]]:
        key = (cuisine, query)
        cached = self._cuisine_cache.get(key)
        if cached and monotonic() < cached[0]:
            return cached[1]
        params = {"limit": "50", "cuisine": cuisine}
        if query:
            params["q"] = query
        results, cursor = await self._search_page(params)
        # Two pages cover the current catalogue's largest cuisine in either group.
        if cursor:
            extra, _ = await self._search_page({**params, "cursor": cursor})
            results.extend(extra)
        if key not in self._cuisine_cache and len(self._cuisine_cache) >= 32:
            self._cuisine_cache.pop(next(iter(self._cuisine_cache)))
        self._cuisine_cache[key] = (monotonic() + CUISINE_CACHE_SECONDS, results)
        return results

    async def search(
        self, query: str, *, cuisine: str = "", goal: str = "", complexity: str = "", suggestions: bool = False,
        produce: SeasonalProduce | None = None, suggestion_limit: int = SUGGESTION_LIMIT,
    ) -> list[dict[str, Any]]:
        """Search the catalogue or choose a short set of dishes matching the preferences."""
        query = query.strip()
        cuisines = RECIPE_CUISINES.get(cuisine, ())

        # The provider accepts one cuisine per request. Cache the individual lists
        # so changing the cooking goal does not repeat the group requests.
        if len(cuisines) > 1:
            async with self._cuisine_lock:
                results_by_cuisine = await asyncio.gather(
                    *(self._cuisine_results(value, query) for value in cuisines)
                )
            results = {
                recipe["id"]: recipe
                for matches in results_by_cuisine
                for recipe in matches
                if _matches_goal(recipe, goal)
            }
            matches = await self._filter_complexity(list(results.values()), complexity, suggestions)
            return _top_suggestions(matches, produce, suggestion_limit) if suggestions else matches[:12]

        params = {"limit": ("50" if produce else "24") if suggestions else "12"}
        if query:
            params["q"] = query
        elif not (cuisine or goal or complexity):
            if not (suggestions and produce):
                params["has_photo"] = "true"
            if suggestions:
                params["category"] = "dinner"
        if cuisines:
            params["cuisine"] = cuisines[0]
        if goal == "quick":
            params["max_total_minutes"] = str(QUICK_MINUTES)
        elif goal:
            params["tags"] = goal

        if complexity and suggestions and not query and not cuisines:
            params["category"] = "dinner"
        results, _ = await self._search_page(params)
        results = await self._filter_complexity(results, complexity, suggestions)
        return _top_suggestions(results, produce, suggestion_limit) if suggestions else results

    async def _filter_complexity(self, results: list[dict], complexity: str, suggestions: bool) -> list[dict]:
        if not complexity:
            # A compact result has no method. Only show grades from known details.
            return [self._opened.get(row["id"], row) for row in results]
        if suggestions:
            results = sorted(results, key=lambda row: row["category"] not in ("lunch", "dinner"))
        matches = []
        for row in results[:12]:
            recipe = await self.get(row["id"])
            if recipe.get("complexity", {}).get("level") == complexity:
                matches.append(recipe)
        return matches

    async def cached_detail(self, recipe_id: str) -> dict | None:
        """Return a known detail without contacting the catalogue."""
        if recipe_id in self._opened:
            return self._opened[recipe_id]
        async with self._lock:
            saved = (await self._load()).get(recipe_id)
        return saved if saved and "steps" in saved else None

    async def get(self, recipe_id: str) -> dict[str, Any]:
        if not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9:_-]{0,120}", recipe_id):
            raise HomeAssistantError("Invalid recipe ID.")
        async with self._detail_lock:
            async with self._lock:
                saved = (await self._load()).get(recipe_id)
            if saved and "steps" in saved and "complexity" in saved:
                return saved
            if recipe_id in self._opened:
                return self._opened[recipe_id]
            try:
                payload = await self._request(f"{BASE_URL}/{recipe_id}", {})
                source = _object(payload.get("recipe"))
                if source.get("id") != recipe_id:
                    raise HomeAssistantError("The open recipe catalog returned an unexpected recipe.")
                recipe = normalize_recipe(source)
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

    async def _load(self) -> dict[str, dict]:
        if self._favourites is None:
            self._favourites = await self._storage.async_load() or {}
        return self._favourites

    async def favourites(self) -> list[dict[str, Any]]:
        async with self._lock:
            return sorted((await self._load()).values(), key=lambda recipe: recipe["name"].casefold())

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

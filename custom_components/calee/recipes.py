"""Open Recipe Corpus client and saved household recipes."""

from __future__ import annotations

import asyncio
import math
from typing import Any
from urllib.parse import urlsplit

from aiohttp import ClientError, ClientTimeout
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

BASE_URL = "https://recipes.airon.app/v1/recipes"
CHANGE_EVENT = "calee_changed"
USER_AGENT = "Calee/2026.11 (https://github.com/icn-brendon/calee)"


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

    return {
        "id": data["id"],
        "name": data["name"].strip(),
        "summary": data.get("summary") or "",
        "servings": data.get("servings") if _positive_number(data.get("servings")) else None,
        "minutes": minutes if _positive_number(minutes) else None,
        "ingredients": ingredients,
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


class RecipeLibrary:
    """Keep favourites usable when the public recipe service is offline."""

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.hass = hass
        self._storage: Store[dict[str, dict]] = Store(hass, 1, f"calee.recipes.{entry_id}")
        self._lock = asyncio.Lock()
        self._favourites: dict[str, dict] | None = None
        self._opened: dict[str, dict] = {}

    async def _request(self, url: str, params: dict[str, str]) -> dict[str, Any]:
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
                    raise HomeAssistantError("Recipe search is busy. Try again in a few seconds.")
                if response.status == 404:
                    raise HomeAssistantError("That recipe is no longer available.")
                response.raise_for_status()
                payload = await response.json() if response.status == 200 else None
                if not isinstance(payload, dict):
                    raise HomeAssistantError("The open recipe catalog returned an unexpected response.")
                return payload
        except (ClientError, TimeoutError, ValueError) as err:
            raise HomeAssistantError("Could not reach the open recipe catalog. Try again.") from err

    async def search(self, query: str) -> list[dict[str, Any]]:
        params = {"limit": "12"}
        if query.strip():
            params["q"] = query.strip()
        else:
            params["has_photo"] = "true"
        payload = await self._request(BASE_URL, params)
        results = payload.get("results")
        if not isinstance(results, list):
            raise HomeAssistantError("The open recipe catalog returned an unexpected response.")
        return [
            normalize_recipe(item)
            for item in results
            if isinstance(item, dict) and isinstance(item.get("id"), str)
            and isinstance(item.get("name"), str) and item["name"].strip()
        ]

    async def get(self, recipe_id: str) -> dict[str, Any]:
        async with self._lock:
            saved = (await self._load()).get(recipe_id)
        if saved:
            return saved
        if recipe_id not in self._opened:
            payload = await self._request(f"{BASE_URL}/{recipe_id}", {})
            source = _object(payload.get("recipe"))
            if source.get("id") != recipe_id:
                raise HomeAssistantError("The open recipe catalog returned an unexpected recipe.")
            recipe = normalize_recipe(source)
            if len(self._opened) >= 32:
                self._opened.pop(next(iter(self._opened)))
            self._opened[recipe_id] = recipe
        return self._opened[recipe_id]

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

"""Recipe discovery, favourites and grocery transfer WebSocket commands."""

from __future__ import annotations

from collections import defaultdict

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from ..const import DOMAIN
from ..permissions import async_require_write
from ..recipe_method import COMPLEXITIES
from ..recipes import RECIPE_CUISINES, RECIPE_GOALS, RecipeLibrary
from .helpers import _get_api, _get_store, _seasonal_produce

RECIPE_ID = vol.Match(r"^[a-zA-Z0-9][a-zA-Z0-9:_-]{0,120}\Z")

# Keep precision and case familiar to Calee's grocery units.
SHOPPING_UNITS = {"l": "L", "ml": "mL", "to_taste": ""}


def _library(hass: HomeAssistant) -> RecipeLibrary:
    for data in hass.data.get(DOMAIN, {}).values():
        if isinstance(data, dict) and "recipes" in data:
            return data["recipes"]
    raise HomeAssistantError("Calee isn't ready.")


@websocket_api.websocket_command({
    vol.Required("type"): "calee/recipes/search",
    vol.Optional("query", default=""): vol.All(str, vol.Length(max=160)),
    vol.Optional("cuisine", default=""): vol.In(("", *RECIPE_CUISINES)),
    vol.Optional("complexity", default=""): vol.In(("", *COMPLEXITIES)),
    vol.Optional("goal", default=""): vol.In(("", *RECIPE_GOALS)),
    vol.Optional("suggestions", default=False): bool,
    vol.Optional("collection", default="all"): vol.In(("all", "cook", "external")),
    vol.Optional("limit"): vol.All(int, vol.Range(min=1, max=200)),
})
@websocket_api.async_response
async def search(hass: HomeAssistant, connection, msg) -> None:
    try:
        recipes = await _library(hass).search(
            msg["query"], cuisine=msg["cuisine"], goal=msg["goal"], complexity=msg["complexity"], suggestions=msg["suggestions"],
            collection=msg["collection"],
            produce=_seasonal_produce(hass, dt_util.now().date()) if msg["suggestions"] else None,
            **({"suggestion_limit": msg["limit"], "result_limit": msg["limit"]} if "limit" in msg else {}),
        )
        if "limit" in msg or not msg["complexity"]:
            recipes = [
                {**{key: value for key, value in recipe.items() if key != "steps"}, "ingredients": []}
                for recipe in recipes
            ]
        connection.send_result(msg["id"], recipes)
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "recipe_search_failed", str(error))


@websocket_api.websocket_command({
    vol.Required("type"): "calee/recipes/get",
    vol.Required("recipe_id"): RECIPE_ID,
})
@websocket_api.async_response
async def get(hass: HomeAssistant, connection, msg) -> None:
    try:
        connection.send_result(msg["id"], await _library(hass).get(msg["recipe_id"]))
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "recipe_load_failed", str(error))


@websocket_api.websocket_command({
    vol.Required("type"): "calee/recipes/favourites",
})
@websocket_api.async_response
async def favourites(hass: HomeAssistant, connection, msg) -> None:
    try:
        connection.send_result(msg["id"], await _library(hass).favourites())
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "recipe_load_failed", str(error))


@websocket_api.websocket_command({
    vol.Required("type"): "calee/recipes/set_favourite",
    vol.Required("recipe_id"): RECIPE_ID,
    vol.Required("selected"): bool,
})
@websocket_api.async_response
async def set_favourite(hass: HomeAssistant, connection, msg) -> None:
    try:
        library = _library(hass)
        await library.set_favourite(msg["recipe_id"], msg["selected"])
        connection.send_result(msg["id"], await library.favourites())
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "recipe_save_failed", str(error))
    except OSError:
        connection.send_error(msg["id"], "recipe_save_failed", "Could not save favourites. Try again.")


def shopping_ingredients(recipe: dict, selected: list[int]) -> list[dict]:
    """Group repeated ingredients while keeping source amounts traceable."""
    ingredients = recipe["ingredients"]
    grouped = defaultdict(list)
    for index in sorted(set(selected)):
        if index >= len(ingredients):
            raise HomeAssistantError("That ingredient is no longer available. Reopen the recipe.")
        item = ingredients[index]
        grouped[item["name"].casefold()].append(item)

    result = []
    for items in grouped.values():
        first = items[0]
        units = {item["unit"] for item in items}
        amount = sum(item["quantity"] or 0 for item in items)
        if len(units) == 1 and all(item["quantity"] is not None for item in items):
            unit = SHOPPING_UNITS.get(first["unit"], first["unit"])
            detail = ""
        else:
            amount, unit = 1, ""
            detail = ", ".join(
                "to taste" if item["unit"] == "to_taste" else
                f"{item['quantity']:g} {item['unit']}".strip() if item["quantity"] else
                "amount unspecified"
                for item in items
            )
        result.append({
            "title": first["name"],
            "quantity": amount,
            "unit": unit,
            "note": f"Recipe: {recipe['name']}" + (f" · {detail}" if detail else ""),
        })
    return result


@websocket_api.websocket_command({
    vol.Required("type"): "calee/recipes/add_ingredients",
    vol.Required("recipe_id"): RECIPE_ID,
    vol.Required("selected"): vol.All([vol.All(int, vol.Range(min=0))], vol.Length(min=1, max=100)),
})
@websocket_api.async_response
async def add_ingredients(hass: HomeAssistant, connection, msg) -> None:
    try:
        store = _get_store(hass)
        api = _get_api(hass)
        if store is None or api is None:
            raise HomeAssistantError("Calee isn't ready.")
        shopping = next((item for item in store.get_lists().values() if item.list_type == "shopping"), None)
        if shopping is None:
            raise HomeAssistantError("Create a shopping list before adding ingredients.")
        user_id = connection.user.id
        await async_require_write(hass, store, user_id, "list", shopping.id)
        recipe = await _library(hass).get(msg["recipe_id"])
        items = shopping_ingredients(recipe, msg["selected"])
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "recipe_transfer_failed", str(error))
        return

    result: dict[str, list[str]] = {"added": [], "already_on_list": [], "failed": []}
    for item in items:
        try:
            task = await api.async_add_task(list_id=shopping.id, user_id=user_id, merge_existing=False, **item)
            key = "already_on_list" if getattr(task, "_already_on_list", False) else "added"
        except HomeAssistantError:
            key = "failed"
        result[key].append(item["title"])
    connection.send_result(msg["id"], result)


COMMANDS = (search, get, favourites, set_favourite, add_ingredients)

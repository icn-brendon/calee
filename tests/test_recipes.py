"""Recipe catalog and grocery transfer tests."""

from unittest.mock import AsyncMock, Mock

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.calee.recipes import RecipeLibrary, normalize_recipe
from custom_components.calee.ws.ws_recipes import shopping_ingredients

SOURCE = {
    "id": "enwb:123",
    "name": "Pancakes",
    "ingredients": [
        {"name": "Flour", "qty": 0.25, "unit": "kg"},
        {"name": "flour", "qty": 0.25, "unit": "kg"},
        {"name": "Salt", "unit": "to_taste"},
        {"name": "Milk", "qty": 1.5, "unit": "l"},
    ],
    "photo": {"url": "javascript:alert(1)"},
    "attribution": {"url": "https://en.wikibooks.org/wiki/Pancakes"},
}


def test_selected_ingredients_keep_amounts_and_group_repeats():
    recipe = normalize_recipe(SOURCE)

    assert recipe["photo"]["url"] == ""
    assert recipe["attribution"]["url"] == SOURCE["attribution"]["url"]
    assert shopping_ingredients(recipe, [1, 0, 0, 2, 3]) == [
        {"title": "Flour", "quantity": 0.5, "unit": "kg", "note": "Recipe: Pancakes"},
        {"title": "Salt", "quantity": 1, "unit": "", "note": "Recipe: Pancakes · to taste"},
        {"title": "Milk", "quantity": 1.5, "unit": "L", "note": "Recipe: Pancakes"},
    ]
    with pytest.raises(HomeAssistantError, match="no longer available"):
        shopping_ingredients(recipe, [1, 4])


@pytest.mark.asyncio
async def test_favourites_survive_catalog_outage(monkeypatch):
    storage = AsyncMock()
    storage.async_load.return_value = None
    monkeypatch.setattr("custom_components.calee.recipes.Store", Mock(return_value=storage))
    hass = Mock()
    library = RecipeLibrary(hass, "test")
    request = AsyncMock(return_value={"recipe": SOURCE})
    monkeypatch.setattr(library, "_request", request)

    await library.set_favourite(SOURCE["id"], True)
    saved = storage.async_save.await_args.args[0]
    request.assert_awaited_once()

    storage.async_load.return_value = saved
    reloaded = RecipeLibrary(hass, "test")
    offline = AsyncMock(side_effect=HomeAssistantError("Offline"))
    monkeypatch.setattr(reloaded, "_request", offline)

    assert await reloaded.favourites() == [normalize_recipe(SOURCE)]
    assert await reloaded.get(SOURCE["id"]) == normalize_recipe(SOURCE)
    offline.assert_not_awaited()
    await reloaded.set_favourite(SOURCE["id"], False)
    storage.async_save.assert_awaited_with({})


@pytest.mark.asyncio
async def test_browse_requests_images_and_text_search_includes_all_recipes(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    photo = {
        "url": "https://recipes.airon.app/photos/pancakes.webp",
        "ai_generated": True,
        "license": "CC0-1.0",
    }
    request = AsyncMock(return_value={"results": [{**SOURCE, "photo": photo}]})
    monkeypatch.setattr(library, "_request", request)

    browse = await library.search("")
    assert request.await_args.args[1] == {"limit": "12", "has_photo": "true"}
    assert browse[0]["photo"] == {
        "url": photo["url"], "illustration": True, "license": "CC0-1.0", "credit": "",
    }

    await library.search("  Pancakes  ")
    assert request.await_args.args[1] == {"limit": "12", "q": "Pancakes"}

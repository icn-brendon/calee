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


@pytest.mark.asyncio
async def test_suggestions_are_limited_and_prioritise_varied_meals(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    recipes = [
        {
            **SOURCE,
            "id": f"enwb:{index}",
            "category": "dessert" if index == 0 else "dinner",
            "cuisine": "mexican" if index == 9 else "italian",
        }
        for index in range(10)
    ]
    request = AsyncMock(return_value={"results": recipes})
    monkeypatch.setattr(library, "_request", request)

    suggestions = await library.search("", suggestions=True)

    assert request.await_args.args[1] == {"limit": "24", "category": "dinner", "has_photo": "true"}
    assert len(suggestions) == 8
    assert [item["id"] for item in suggestions[:2]] == ["enwb:1", "enwb:9"]
    assert "enwb:0" not in {item["id"] for item in suggestions}


@pytest.mark.asyncio
async def test_grouped_suggestions_reuse_cuisine_results_and_keep_preferences(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")

    async def catalog(_url, params):
        assert params["limit"] == "50"
        recipes = {
            "chinese": {
                "id": "enwb:1", "name": "Chicken", "cuisine": "chinese",
                "tags": ["high_protein"], "time_min": {"total": 45},
            },
            "japanese": {
                "id": "enwb:2", "name": "Tofu", "cuisine": "japanese",
                "tags": ["high_protein", "vegetarian"], "time_min": {"total": 30},
            },
            "thai": {
                "id": "enwb:3", "name": "Soup", "cuisine": "thai",
                "tags": ["vegetarian"], "time_min": {"total": 20},
            },
        }
        recipe = recipes.get(params["cuisine"])
        return {"results": [recipe] if recipe else []}

    request = AsyncMock(side_effect=catalog)
    monkeypatch.setattr(library, "_request", request)

    protein = await library.search("", cuisine="asian", goal="high_protein", suggestions=True)
    quick = await library.search("", cuisine="asian", goal="quick")

    assert [item["id"] for item in protein] == ["enwb:1", "enwb:2"]
    assert [item["id"] for item in quick] == ["enwb:2", "enwb:3"]
    assert {call.args[1]["cuisine"] for call in request.await_args_list} == {
        "chinese", "indian", "japanese", "korean", "thai",
    }
    assert request.await_count == 5


@pytest.mark.asyncio
async def test_single_cuisine_search_passes_preferences_to_catalog(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    request = AsyncMock(return_value={"results": []})
    monkeypatch.setattr(library, "_request", request)

    assert await library.search("  pasta  ", cuisine="italian", goal="quick") == []
    assert request.await_args.args[1] == {
        "limit": "12", "q": "pasta", "cuisine": "italian", "max_total_minutes": "30",
    }


@pytest.mark.asyncio
async def test_grouped_suggestions_include_matches_from_second_page(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")

    async def catalog(_url, params):
        if params["cuisine"] != "italian":
            return {"results": []}
        if "cursor" not in params:
            return {"results": [SOURCE], "next_cursor": "more"}
        assert params["cursor"] == "more"
        return {"results": [{**SOURCE, "id": "enwb:1", "tags": ["budget"]}]}

    request = AsyncMock(side_effect=catalog)
    monkeypatch.setattr(library, "_request", request)

    suggestions = await library.search("", cuisine="mediterranean", goal="budget", suggestions=True)

    assert [item["id"] for item in suggestions] == ["enwb:1"]
    assert request.await_count == 5


@pytest.mark.parametrize(("steps", "level"), [
    (["Serve."], "unrated"),
    (["See the original recipe for a complete list of directions."], "unrated"),
    (["Mix the flour and milk until smooth, then cook each pancake."], "easy"),
    (["Knead the dough and leave it to rise in the bowl."], "moderate"),
    (["Knead the dough, then deep fry each piece separately."], "involved"),
])
def test_method_estimate_uses_steps_and_keeps_elapsed_time_separate(steps, level):
    recipe = normalize_recipe({**SOURCE, "steps": [None, " ", *steps], "time_min": {"total": 240}})
    assert recipe["steps"] == steps
    assert recipe["complexity"]["level"] == level
    assert recipe["minutes"] == 240


@pytest.mark.asyncio
async def test_complexity_checks_detail_once_for_each_bounded_candidate(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    rows = [{**SOURCE, "id": f"enwb:{i}"} for i in range(20)]

    async def catalog(url, params):
        if params:
            return {"results": rows}
        recipe_id = url.rsplit("/", 1)[1]
        steps = ["Mix the flour and milk until smooth, then cook each pancake."]
        return {"recipe": {**SOURCE, "id": recipe_id, "steps": steps if recipe_id == "enwb:3" else []}}

    request = AsyncMock(side_effect=catalog)
    monkeypatch.setattr(library, "_request", request)
    assert [r["id"] for r in await library.search("cake", complexity="easy")] == ["enwb:3"]
    assert request.await_count == 13
    assert len(await library.search("cake", complexity="unrated")) == 11
    assert request.await_count == 14


@pytest.mark.asyncio
async def test_legacy_favourite_survives_outage_then_persists_recovered_method(monkeypatch):
    old = normalize_recipe(SOURCE)
    del old["steps"], old["complexity"]
    storage = AsyncMock()
    storage.async_load.return_value = {old["id"]: old}
    monkeypatch.setattr("custom_components.calee.recipes.Store", Mock(return_value=storage))
    library = RecipeLibrary(Mock(), "test")
    steps = ["Mix all four ingredients and cook in a hot pan."]
    monkeypatch.setattr(library, "_request", AsyncMock(side_effect=[
        HomeAssistantError("Offline"), {"recipe": {**SOURCE, "steps": steps}},
    ]))
    assert await library.get(old["id"]) == old
    assert (await library.get(old["id"]))["steps"] == steps
    assert storage.async_save.await_args.args[0][old["id"]]["complexity"]["level"] == "easy"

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
    library._catalogue = {}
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
async def test_local_catalogue_ranks_photographed_mains_and_applies_filters(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    offline = AsyncMock(side_effect=HomeAssistantError("Offline"))
    monkeypatch.setattr(library, "_request", offline)

    recipes = await library.search("", suggestions=True, complexity="easy", suggestion_limit=24)
    assert len(recipes) == 24
    assert all(recipe["dish_type"] == "main" and recipe["photo"]["url"] for recipe in recipes)
    assert all(not recipe["photo"]["illustration"] and recipe["complexity"]["level"] == "easy" for recipe in recipes)

    quick = await library.search("", cuisine="asian", goal="quick", complexity="easy", suggestions=True)
    assert {row["id"] for row in quick} >= {"unitools:pad-krapow-moo", "unitools:yangzhou-fried-rice"}
    assert all(row["minutes"] <= 30 for row in quick)
    japanese = await library.search("", cuisine="japanese", goal="quick", suggestions=True)
    assert {row["id"] for row in japanese} >= {"unitools:gyudon"}
    assert all(row["cuisine"] == "japanese" and row["minutes"] <= 30 for row in japanese)
    assert (await library.search("gyūdon"))[0]["id"] == "unitools:gyudon"
    recipe = await library.get("unitools:pad-krapow-moo")
    assert recipe["servings"] == 2
    assert recipe["steps"] and recipe["ingredients"][0]["quantity"] == 300
    assert recipe["photo"]["source_url"].endswith("Kraphao_moo.jpg")
    assert recipe["attribution"]["license"] == "CC BY-SA 4.0"
    assert not (await library.get("plwb:10140"))["id"].startswith("unitools:")
    offline.assert_not_awaited()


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
async def test_complexity_filters_the_full_snapshot_before_limiting(hass):
    library = RecipeLibrary(hass, "test")
    rows = [
        normalize_recipe({
            **SOURCE, "id": f"test:{index}", "category": "dinner",
            "name": f"Recipe {index:02d}", "servings": 2,
            "steps": ["Mix the flour and milk until smooth, then cook each pancake."] if index >= 18 else [],
        })
        for index in range(24)
    ]
    library._catalogue = {row["id"]: row for row in rows}
    matches = await library.search("recipe", complexity="easy", result_limit=3)
    assert [recipe["id"] for recipe in matches] == ["test:18", "test:19", "test:20"]
    plan = await library.search("", meal_plan=True, suggestions=True)
    assert len(plan) == 6
    assert all(recipe["complexity"]["level"] == "easy" for recipe in plan)


@pytest.mark.asyncio
async def test_legacy_favourite_survives_outage_then_persists_recovered_method(monkeypatch):
    old = normalize_recipe(SOURCE)
    del old["steps"], old["complexity"]
    storage = AsyncMock()
    storage.async_load.return_value = {old["id"]: old}
    monkeypatch.setattr("custom_components.calee.recipes.Store", Mock(return_value=storage))
    library = RecipeLibrary(Mock(), "test")
    library._catalogue = {}
    steps = ["Mix all four ingredients and cook in a hot pan."]
    monkeypatch.setattr(library, "_request", AsyncMock(side_effect=[
        HomeAssistantError("Offline"), {"recipe": {**SOURCE, "steps": steps}},
    ]))
    assert await library.get(old["id"]) == old
    assert (await library.get(old["id"]))["steps"] == steps
    assert storage.async_save.await_args.args[0][old["id"]]["complexity"]["level"] == "easy"


@pytest.mark.asyncio
async def test_japanese_expansion_keeps_source_links_out_of_the_planner(hass):
    from custom_components.calee.meal_schedule import can_prep

    library = RecipeLibrary(hass, "test")
    browse = await library.search("", cuisine="japanese", suggestions=True, suggestion_limit=200)
    assert len(browse) == 165
    assert all(row["cuisine"] == "japanese" for row in browse)
    assert len({row["region"] for row in browse if row["region"]}) == 46
    assert {"unitools:gyudon", "jp:tonkatsu", "maff:3951"} <= {row["id"] for row in browse}

    for query in ("tonkatsu", "Japanese pork cutlet", "とんかつ"):
        top, *_ = await library.search(query, cuisine="japanese")
        assert top["id"] == "jp:tonkatsu"

    tonkatsu = await library.get("jp:tonkatsu")
    assert tonkatsu["servings"] == 2
    assert tonkatsu["steps"] and tonkatsu["ingredients"]
    assert tonkatsu["photo"]["license"] == "CC0 1.0"
    assert not can_prep(tonkatsu)

    regional = await library.search("Okinawa", cuisine="japanese")
    assert regional and all(row["region"] == "Okinawa" for row in regional)
    await library.set_favourite("maff:565", True)
    (favourite,) = await library.favourites()
    assert favourite["reference"] and favourite["attribution"]["url"].endswith("/565/index.html")

    picks = await library.search("", cuisine="japanese", meal_plan=True, suggestions=True, suggestion_limit=200)
    assert "jp:tonkatsu" in {row["id"] for row in picks}
    assert all(row["servings"] and row["steps"] and not row["reference"] for row in picks)


@pytest.mark.asyncio
async def test_japanese_cook_collection_has_modern_recipes_and_upgrades_saved_links(hass, monkeypatch):
    old = normalize_recipe({
        "id": "jp-reference:salmon-teriyaki", "name": "Salmon teriyaki", "cuisine": "japanese",
        "reference": True, "attribution": {"url": "https://example.com/teriyaki"},
    })
    storage = AsyncMock()
    storage.async_load.return_value = {old["id"]: old}
    monkeypatch.setattr("custom_components.calee.recipes.Store", Mock(return_value=storage))
    library = RecipeLibrary(hass, "test")

    recipes = await library.search("", cuisine="japanese", suggestions=True, suggestion_limit=200, collection="cook")
    assert len(recipes) == 41
    assert all(recipe["steps"] and recipe["ingredients"] and not recipe["reference"] for recipe in recipes)
    assert all("modern_japanese" in recipe["tags"] for recipe in recipes[:12])
    assert {"jp:air-fryer-chicken-katsu", "jp:miso-butter-mushroom-udon", old["id"]} <= {
        recipe["id"] for recipe in recipes
    }
    quick = await library.search("", cuisine="japanese", goal="quick", collection="cook", result_limit=200)
    assert "jp:miso-butter-mushroom-udon" in {recipe["id"] for recipe in quick}
    assert all(recipe["minutes"] <= 30 for recipe in quick)

    references = await library.search("", cuisine="japanese", suggestions=True, suggestion_limit=200, collection="external")
    assert len(references) == 124
    assert all(recipe["reference"] for recipe in references)
    (saved,) = await library.favourites()
    assert saved["id"] == old["id"] and saved["steps"] and not saved["reference"]
    assert await library.get(old["id"]) == saved
    storage.async_save.assert_awaited_once_with({old["id"]: saved})

"""Weekly meal planning and publish behaviour."""

from collections import Counter
from datetime import date, time
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock
from zoneinfo import ZoneInfo

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.calee.meal_plans import MealPlanner, build_week, grocery_items


def recipe(key, ingredient):
    return {
        "id": key, "name": key.title(), "category": "dinner", "servings": 2, "minutes": 35,
        "ingredients": [{"name": ingredient, "quantity": 0.4, "unit": "kg"}],
    }


def test_batch_assigns_lunch_and_dinner_across_seven_days():
    recipes = [recipe("chicken", "Chicken"), recipe("tofu", "Tofu")]
    rows = build_week(date(2026, 12, 7), recipes, ["lunch", "dinner"], True)

    assert len(rows) == 14
    assert rows[0]["date"] == "2026-12-07"
    assert rows[-1]["date"] == "2026-12-13"
    for lunch, dinner in zip(rows[::2], rows[1::2], strict=True):
        assert lunch["date"] == dinner["date"]
        assert lunch["recipe"]["id"] != dinner["recipe"]["id"]


def test_groceries_scale_with_portions_and_combine_shared_ingredients():
    meals = {"chicken": recipe("chicken", "Rice"), "tofu": recipe("tofu", "rice")}
    assert grocery_items(meals, Counter(chicken=2, tofu=1), 3) == [
        {"title": "Rice", "quantity": 1.8, "unit": "kg", "note": ""},
    ]


@pytest.mark.asyncio
async def test_publish_checks_draft_owner_and_retries_without_duplicate_events_or_groceries():
    source = recipe("chicken", "Chicken")
    library = Mock(search=AsyncMock(return_value=[source]), get=AsyncMock(return_value=source),
                   cached_detail=AsyncMock(return_value=None))
    guide_store = AsyncMock()
    guide_store.async_load.return_value = {}
    planner = MealPlanner(library, guide_store)
    draft = await planner.draft("user", {
        "start": date(2026, 12, 7), "lunch": False, "dinner": True, "portions": 2,
        "prep_date": date(2026, 12, 6), "prep_time": time(15), "prep_minutes": 120,
        "dinner_time": time(18), "cuisine": "", "goal": "", "variation": 0,
    })
    events = {}

    async def create(**values):
        event = SimpleNamespace(id=values["external_id"], deleted_at=None, **values)
        events[event.id] = event
        return event

    api = Mock(
        async_upsert_shift=AsyncMock(side_effect=create),
        async_add_task=AsyncMock(side_effect=[OSError("temporary storage error"), SimpleNamespace()]),
    )
    store = Mock(
        find_event_by_source=lambda _, token: events.get(token),
        get_active_tasks=lambda **_: [],
    )
    args = (draft["id"], [draft["rows"][0]["key"]], SimpleNamespace(id="family"),
            SimpleNamespace(id="shopping"), ZoneInfo("Australia/Adelaide"))
    with pytest.raises(HomeAssistantError, match="expired"):
        await planner.publish(api, store, "other", *args)
    with pytest.raises(OSError):
        await planner.publish(api, store, "user", *args)
    result = await planner.publish(api, store, "user", *args)
    assert await planner.publish(api, store, "user", *args) == result
    assert api.async_upsert_shift.await_count == 2
    assert api.async_add_task.await_count == 2
    assert events["family|2026-12-07|prep"].start == "2026-12-06T15:00:00+10:30"
    assert events["family|2026-12-07:dinner"].start == "2026-12-07T18:00:00+10:30"
    assert result["groceries_added"] == 1
    guides = guide_store.async_save.await_args_list[0].args[0]
    assert guides["family|2026-12-07|prep"] == {
        "mode": "prep", "dishes": [{"recipe_id": "chicken", "portions": 2}],
    }
    assert guides["family|2026-12-07:dinner"]["mode"] == "serve"
    guide_store.async_load.return_value = guides
    restarted = MealPlanner(library, guide_store)
    assert await restarted.cooking_guide(events["family|2026-12-07|prep"]) == {
        "mode": "prep", "dishes": [{"recipe": source, "portions": 2}],
    }


@pytest.mark.asyncio
async def test_legacy_prep_verifies_source_before_resolving_each_dish():
    guide_store = AsyncMock()
    guide_store.async_load.return_value = {}
    tofu = {"id": "tofu", "attribution": {"url": "https://example.com/tofu"}}
    library = Mock(search=AsyncMock(side_effect=[[tofu], [tofu]]), get=AsyncMock(return_value=tofu))
    event = SimpleNamespace(external_id="family|2026-12-07|prep", note=(
        "6 servings · Tofu\nhttps://example.com/tofu\n\n2 servings · Other\nhttps://example.com/other"
    ))
    assert await MealPlanner(library, guide_store).cooking_guide(event) == {
        "mode": "prep", "dishes": [{"recipe": tofu, "portions": 6}],
    }
    library.get.assert_awaited_once_with("tofu")


@pytest.mark.asyncio
async def test_calendar_only_batch_keeps_each_selected_dish_and_its_yield():
    library = Mock(search=AsyncMock(return_value=[recipe("tofu", "Tofu"), recipe("rice", "Rice")]),
                   get=AsyncMock(), cached_detail=AsyncMock(return_value=None))
    guide_store = AsyncMock()
    guide_store.async_load.return_value = {}
    planner = MealPlanner(library, guide_store)
    draft = await planner.draft("cook", {
        "start": date(2026, 12, 7), "lunch": True, "dinner": True, "portions": 3,
        "prep_date": date(2026, 12, 6), "prep_time": time(15), "prep_minutes": 120,
        "lunch_time": time(12), "dinner_time": time(18), "cuisine": "", "goal": "quick",
        "complexity": "easy", "variation": 0,
    })
    assert library.search.await_args.kwargs["complexity"] == "easy"
    assert library.search.await_args.kwargs["goal"] == "quick"
    api = Mock(async_upsert_shift=AsyncMock(return_value=SimpleNamespace(id="id")))
    await planner.publish(api, Mock(find_event_by_source=Mock(return_value=None)), "cook",
                          draft["id"], [row["key"] for row in draft["rows"][:3]],
                          SimpleNamespace(id="family"), None, ZoneInfo("Australia/Adelaide"))
    refs = guide_store.async_save.await_args.args[0]["family|2026-12-07|prep"]["dishes"]
    assert refs == [{"recipe_id": "tofu", "portions": 6}, {"recipe_id": "rice", "portions": 3}]
    library.get.assert_not_awaited()


@pytest.mark.asyncio
async def test_shopping_and_calendar_pin_one_snapshot_per_distinct_method():
    source = {**recipe("soup", "Carrot"), "steps": ["Cook the chopped carrot in water until tender."]}
    library = Mock(search=AsyncMock(return_value=[source]), get=AsyncMock(return_value=source))
    guide_store = AsyncMock()
    guide_store.async_load.return_value = {}
    planner = MealPlanner(library, guide_store)
    draft = await planner.draft("cook", {
        "start": date(2026, 12, 7), "lunch": True, "dinner": False, "portions": 3,
        "prep_date": date(2026, 12, 6), "prep_time": time(15), "prep_minutes": 120,
        "lunch_time": time(12), "dinner_time": time(18), "cuisine": "", "goal": "", "variation": 0,
    })
    api = Mock(async_upsert_shift=AsyncMock(return_value=SimpleNamespace(id="id")),
               async_add_task=AsyncMock(return_value=SimpleNamespace()))
    store = Mock(find_event_by_source=Mock(return_value=None), get_active_tasks=Mock(return_value=[]))
    await planner.publish(api, store, "cook", draft["id"], [row["key"] for row in draft["rows"][:2]],
                          SimpleNamespace(id="family"), SimpleNamespace(id="shopping"), ZoneInfo("UTC"))
    guides = guide_store.async_save.await_args.args[0]
    (version,) = guides["snapshots"]
    for key in ("family|2026-12-07|prep", "family|2026-12-07:lunch", "family|2026-12-08:lunch"):
        assert guides[key]["dishes"][0]["snapshot"] == version
    guide_store.async_load.return_value = guides
    library.get.reset_mock()
    result = await MealPlanner(library, guide_store).cooking_guide(SimpleNamespace(external_id=key))
    assert result["dishes"] == [{"recipe": source, "portions": 3}]
    library.get.assert_not_awaited()

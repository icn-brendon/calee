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
    library = Mock(search=AsyncMock(return_value=[source]), get=AsyncMock(return_value=source))
    planner = MealPlanner(library)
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

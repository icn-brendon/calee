"""Weekly meal planning and publish behaviour."""

from collections import Counter
from datetime import date, time
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock
from zoneinfo import ZoneInfo

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.calee.meal_plans import MealPlanner, grocery_items
from custom_components.calee.meal_schedule import build_week, cooking_allocation, resolve_leftovers


def recipe(key, ingredient):
    return {
        "id": key, "name": key.title(), "category": "dinner", "servings": 2, "minutes": 35,
        "ingredients": [{"name": ingredient, "quantity": 0.4, "unit": "kg"}],
    }


def test_batch_assigns_lunch_and_dinner_across_seven_days():
    recipes = [recipe("chicken", "Chicken"), recipe("tofu", "Tofu")]
    rows = build_week(date(2026, 12, 7), recipes, ["lunch", "dinner"], date(2026, 12, 6))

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
    assert {item["recipe_id"]: item["portions"] for item in refs} == {"tofu": 6, "rice": 3}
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


def test_week_keeps_dinners_distinct_and_links_only_next_day_leftovers():
    dishes = [recipe(name, name.title()) for name in ("chicken", "tofu", "tuna nigiri", "beef", "lentils", "eggs", "prawn", "bowl")]
    rows = build_week(date(2026, 12, 7), dishes, ["lunch", "dinner"], date(2026, 12, 6), leftovers=True)
    assert len({row["recipe"]["id"] for row in rows if row["kind"] == "dinner"}) == 7
    assert not any(row["recipe"]["id"] == "tuna nigiri" and (row["prep"] or row["leftover_of"]) for row in rows)
    linked = [row for row in rows if row["leftover_of"]]
    assert linked
    for row in linked:
        origin = next(source for source in rows if source["key"] == row["leftover_of"])
        assert (date.fromisoformat(row["date"]) - date.fromisoformat(origin["date"])).days == 1
        assert row["recipe"]["id"] == origin["recipe"]["id"]
    assert sum(row["prep"] for row in rows) <= 2
    dependent, prep = cooking_allocation(rows)
    assert sum(map(len, dependent.values())) == len(linked)
    assert sum(prep.values()) >= sum(row["prep"] for row in rows)


@pytest.mark.asyncio
async def test_swap_preserves_other_dishes_and_regeneration_preserves_locks():
    dishes = [recipe(name, name.title()) for name in ("chicken", "tofu", "beef", "lentils", "eggs", "prawn", "bowl", "fish")]
    planner = MealPlanner(Mock(search=AsyncMock(return_value=dishes)), AsyncMock())
    opts = {
        "start": date(2026, 12, 7), "lunch": True, "dinner": True, "portions": 2,
        "prep_date": None, "lunch_time": time(12), "dinner_time": time(18), "cuisine": "",
        "goal": "", "variation": 0, "leftovers": True,
    }
    draft = await planner.draft("cook", opts)
    lunch = next(row for row in draft["rows"] if row["leftover_of"])
    dinner_key = lunch["leftover_of"]
    with pytest.raises(HomeAssistantError, match="expired"):
        await planner.swap("someone-else", draft["id"], dinner_key)
    options = await planner.swap("cook", draft["id"], dinner_key)
    assert len(options["choices"]) == 3
    swapped = await planner.swap("cook", draft["id"], dinner_key, options["choices"][0]["id"])
    before = {row["key"]: row for row in draft["rows"]}
    after = {row["key"]: row for row in swapped["rows"]}
    assert before[dinner_key]["title"] != after[dinner_key]["title"]
    assert after[lunch["key"]]["leftover_of"] is None
    assert [key for key in before if before[key]["title"] != after[key]["title"]] == [dinner_key]
    moved = resolve_leftovers([row for row in planner._drafts[draft["id"]]["rows"] if row["key"] != dinner_key])
    assert all(row.get("leftover_of") != dinner_key for row in moved)
    regenerated = await planner.draft("cook", {
        **opts, "previous_id": draft["id"], "locked_keys": [dinner_key], "variation": 1,
    })
    assert next(row["title"] for row in regenerated["rows"] if row["key"] == dinner_key) == after[dinner_key]["title"]


@pytest.mark.asyncio
async def test_filling_a_saved_week_does_not_reuse_unallocated_prep_portions():
    source = recipe("tofu", "Tofu")
    library = Mock(search=AsyncMock(return_value=[source]), cached_detail=AsyncMock(return_value=None))
    guide_store = AsyncMock()
    prep_key = "family|2026-12-07|prep"
    guides = {prep_key: {"mode": "prep", "dishes": [{"recipe_id": "chicken", "portions": 2}]}}
    guide_store.async_load.return_value = guides
    planner = MealPlanner(library, guide_store)
    draft = await planner.draft("cook", {
        "start": date(2026, 12, 7), "lunch": True, "dinner": False, "portions": 2,
        "prep_date": date(2026, 12, 6), "prep_time": time(15), "prep_minutes": 120,
        "lunch_time": time(12), "cuisine": "", "goal": "", "variation": 0,
    })
    earlier = SimpleNamespace(id="old-prep", deleted_at=None)
    store = Mock(find_event_by_source=lambda _, key: earlier if key == prep_key else None)
    api = Mock(async_upsert_shift=AsyncMock(return_value=SimpleNamespace(id="new-lunch")))
    result = await planner.publish(api, store, "cook", draft["id"], [draft["rows"][0]["key"]],
                                   SimpleNamespace(id="family"), None, ZoneInfo("UTC"))
    stored = guide_store.async_save.await_args.args[0]
    assert not result["prep_added"]
    assert stored[prep_key] == guides[prep_key]
    assert stored["family|2026-12-07:lunch"]["mode"] == "cook"
    assert "Cook 2 portions" in api.async_upsert_shift.await_args.kwargs["note"]


@pytest.mark.asyncio
async def test_shopping_review_preserves_pantry_and_tops_up_only_approved_quantities():
    source = recipe("chicken", "Brown rice")
    source["ingredients"] += [
        {"name": "Salt", "quantity": None, "unit": "to_taste"},
        {"name": "Chicken", "quantity": 1, "unit": "kg"},
        {"name": "Olive oil", "quantity": 500, "unit": "ml"},
    ]
    library = Mock(search=AsyncMock(return_value=[source]), get=AsyncMock(return_value=source),
                   cached_detail=AsyncMock(return_value=None))
    guide_store = AsyncMock()
    guide_store.async_load.return_value = {}
    planner = MealPlanner(library, guide_store)
    draft = await planner.draft("cook", {
        "start": date(2026, 12, 7), "lunch": False, "dinner": True, "portions": 2,
        "prep_date": None, "dinner_time": time(18), "cuisine": "", "goal": "", "variation": 0,
    })
    tasks = {
        key: SimpleNamespace(id=key, title=title, quantity=quantity, unit=unit, version=1,
                             note="", completed=False, deleted_at=None, list_id="shopping")
        for key, title, quantity, unit in (
            ("rice", "brown rice", 300, "g"), ("chicken", "Chicken", 1, "pack"),
            ("oil", "Olive oil", 0.25, "L"),
        )
    }
    store = Mock(find_event_by_source=Mock(return_value=None),
                 get_active_tasks=lambda **_: list(tasks.values()), get_task=tasks.get)
    api = Mock(async_upsert_shift=AsyncMock(return_value=SimpleNamespace(id="id")),
               async_update_task=AsyncMock(), async_add_task=AsyncMock())
    keys = [draft["rows"][0]["key"]]
    calendar, shopping = SimpleNamespace(id="family"), SimpleNamespace(id="shopping")
    review = await planner.shopping_review(store, "cook", draft["id"], keys, calendar, shopping)
    rows = {row["title"]: row for row in review["items"]}
    assert rows["Brown rice"]["add_quantity"] == 100
    assert rows["Olive oil"]["add_quantity"] == 0.25
    assert rows["Chicken"]["status"] == "check"
    assert rows["Salt"]["status"] == "new"
    assert "version" not in rows["Brown rice"]
    args = (api, store, "cook", draft["id"], keys, calendar, shopping, ZoneInfo("UTC"))
    with pytest.raises(HomeAssistantError, match="Review the shopping selections"):
        await planner.publish(*args, review_id=review["id"], top_up_keys=[rows["Chicken"]["key"]])
    api.async_upsert_shift.assert_not_awaited()

    tasks["oil"].version = 2  # Someone edited the list while the review was open.
    choices = {
        "review_id": review["id"], "pantry_keys": [rows["Salt"]["key"]],
        "top_up_keys": [rows["Brown rice"]["key"], rows["Olive oil"]["key"]],
    }
    receipt = await planner.publish(*args, **choices)
    assert await planner.publish(*args, **choices) == receipt
    assert receipt["groceries_topped_up"] == 1
    assert receipt["groceries_skipped"] == 1
    assert receipt["groceries_already_on_list"] == 1
    assert receipt["groceries_changed"] == 1
    library.get.assert_awaited_once()
    api.async_add_task.assert_not_awaited()
    api.async_update_task.assert_awaited_once_with(task_id="rice", version=1, quantity=400, user_id="cook")

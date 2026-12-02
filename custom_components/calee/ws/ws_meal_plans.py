"""Weekly meal planning commands."""

from datetime import time, timedelta
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv

from ..const import DOMAIN
from ..meal_plans import SOURCE, MealPlanner
from ..permissions import async_require_write, can_read, is_strict_privacy
from ..recipe_method import COMPLEXITIES
from ..recipes import RECIPE_CUISINES, RECIPE_GOALS
from .helpers import _get_api, _get_store, _seasonal_produce

CLOCK = vol.All(vol.Match(r"^(?:[01][0-9]|2[0-3]):[0-5][0-9]\Z"), time.fromisoformat)
DRAFT_ID = vol.Match(r"^[a-f0-9]{32}\Z")
RECIPE_ID = vol.Match(r"^[a-zA-Z0-9][a-zA-Z0-9:_-]{0,120}\Z")
SHOPPING_KEYS = vol.All([vol.Match(r"^[0-9]{1,5}\Z")], vol.Length(max=1000))
PLAN_KEY = vol.Match(r"^\d{4}-\d{2}-\d{2}:(?:lunch|dinner)\Z")


def _planner(hass: HomeAssistant) -> MealPlanner:
    for data in hass.data.get(DOMAIN, {}).values():
        if isinstance(data, dict) and "meal_planner" in data:
            return data["meal_planner"]
    raise HomeAssistantError("Calee isn't ready.")


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/draft",
    vol.Required("start"): cv.date,
    vol.Required("lunch"): bool,
    vol.Required("dinner"): bool,
    vol.Required("portions"): vol.All(int, vol.Range(min=1, max=24)),
    vol.Optional("prep_date", default=None): vol.Any(None, cv.date),
    vol.Optional("prep_time", default="15:00"): CLOCK,
    vol.Optional("prep_minutes", default=120): vol.All(int, vol.Range(min=30, max=360)),
    vol.Optional("lunch_time", default="12:00"): CLOCK,
    vol.Optional("dinner_time", default="18:00"): CLOCK,
    vol.Optional("cuisine", default=""): vol.In(("", *RECIPE_CUISINES)),
    vol.Optional("complexity", default=""): vol.In(("", *COMPLEXITIES)),
    vol.Optional("goal", default=""): vol.In(("", *RECIPE_GOALS)),
    vol.Optional("leftovers", default=True): bool,
    vol.Optional("previous_id"): DRAFT_ID,
    vol.Optional("locked_keys", default=list): vol.All([PLAN_KEY], vol.Length(max=14)),
    vol.Optional("variation", default=0): vol.All(int, vol.Range(min=0)),
})
@websocket_api.async_response
async def draft(hass: HomeAssistant, connection, msg) -> None:
    try:
        produce = _seasonal_produce(hass, msg["prep_date"] or msg["start"])
        result = await _planner(hass).draft(connection.user.id, msg, produce=produce)
        connection.send_result(msg["id"], result)
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "meal_plan_draft_failed", str(error))


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/week",
    vol.Required("start"): cv.date,
    vol.Required("calendar_id"): str,
})
@websocket_api.async_response
async def week(hass: HomeAssistant, connection, msg) -> None:
    store = _get_store(hass)
    calendar_id = msg["calendar_id"]
    if (
        store is None
        or not store.get_calendar(calendar_id)
        or not can_read(
            store, connection.user.id, "calendar", calendar_id,
            strict=is_strict_privacy(hass), is_admin=connection.user.is_admin,
        )
    ):
        connection.send_error(msg["id"], "meal_calendar_unavailable", "Calendar is unavailable.")
        return
    start = msg["start"]
    if start.year > 9998:
        connection.send_error(msg["id"], "meal_week_invalid", "Choose an earlier week.")
        return
    end = (start + timedelta(days=6)).isoformat()
    prefix = f"{calendar_id}|"
    prep_key = f"{prefix}{start}|prep"
    events = []
    for event in store.get_active_events(calendar_id):
        key = event.external_id or ""
        if event.source != SOURCE or not key.startswith(prefix):
            continue
        meal_date = key.removeprefix(prefix).split(":", 1)[0]
        if key == prep_key or (":" in key.removeprefix(prefix) and start.isoformat() <= meal_date <= end):
            events.append(event.to_dict())
    connection.send_result(msg["id"], sorted(events, key=lambda event: event["start"]))


async def _publish_targets(hass, user, msg):
    store = _get_store(hass)
    if store is None:
        raise HomeAssistantError("Calee isn't ready.")
    calendar = store.get_calendar(msg["calendar_id"])
    if not calendar:
        raise HomeAssistantError("Choose an available Calee calendar.")
    await async_require_write(hass, store, user, "calendar", calendar.id)
    shopping = None
    if msg.get("shopping_id"):
        shopping = store.get_list(msg["shopping_id"])
        if not shopping or shopping.list_type != "shopping":
            raise HomeAssistantError("Choose an available shopping list.")
        await async_require_write(hass, store, user, "list", shopping.id)
    return store, calendar, shopping


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/shopping_review",
    vol.Required("draft_id"): DRAFT_ID,
    vol.Required("calendar_id"): str,
    vol.Required("shopping_id"): vol.All(str, vol.Length(min=1)),
    vol.Required("keys"): vol.All([PLAN_KEY], vol.Length(min=1, max=14)),
})
@websocket_api.async_response
async def shopping_review(hass: HomeAssistant, connection, msg) -> None:
    try:
        user = connection.user.id
        store, calendar, shopping = await _publish_targets(hass, user, msg)
        result = await _planner(hass).shopping_review(
            store, user, msg["draft_id"], msg["keys"], calendar, shopping,
        )
        connection.send_result(msg["id"], result)
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "meal_plan_shopping_review_failed", str(error))
    except OSError:
        connection.send_error(msg["id"], "meal_plan_shopping_review_failed", "Could not load ingredients. Try again.")


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/publish",
    vol.Required("draft_id"): DRAFT_ID,
    vol.Required("calendar_id"): str,
    vol.Optional("shopping_id"): str,
    vol.Required("keys"): vol.All([PLAN_KEY], vol.Length(min=1, max=14)),
    vol.Optional("review_id"): DRAFT_ID,
    vol.Optional("pantry_keys", default=list): SHOPPING_KEYS,
    vol.Optional("top_up_keys", default=list): SHOPPING_KEYS,
})
@websocket_api.async_response
async def publish(hass: HomeAssistant, connection, msg) -> None:
    try:
        user = connection.user.id
        store, calendar, shopping = await _publish_targets(hass, user, msg)
        api = _get_api(hass)
        if api is None:
            raise HomeAssistantError("Calee isn't ready.")
        try:
            zone = ZoneInfo(calendar.timezone or hass.config.time_zone)
        except ZoneInfoNotFoundError as error:
            raise HomeAssistantError("The calendar time zone is invalid.") from error
        result = await _planner(hass).publish(
            api, store, user, msg["draft_id"], msg["keys"], calendar, shopping, zone,
            review_id=msg.get("review_id"), pantry_keys=msg["pantry_keys"], top_up_keys=msg["top_up_keys"],
        )
        connection.send_result(msg["id"], result)
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "meal_plan_publish_failed", str(error))
    except OSError:
        connection.send_error(msg["id"], "meal_plan_publish_failed", "Could not save everything. Retry this plan.")


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/cooking_guide",
    vol.Required("event_id"): str,
})
@websocket_api.async_response
async def cooking_guide(hass: HomeAssistant, connection, msg) -> None:
    store = _get_store(hass)
    event = store.get_event(msg["event_id"]) if store else None
    if (
        not event or event.deleted_at or event.source != SOURCE
        or not can_read(store, connection.user.id, "calendar", event.calendar_id,
                        strict=is_strict_privacy(hass), is_admin=connection.user.is_admin)
    ):
        connection.send_error(msg["id"], "meal_unavailable", "This meal is unavailable.")
        return
    try:
        connection.send_result(msg["id"], await _planner(hass).cooking_guide(event))
    except (HomeAssistantError, OSError) as error:
        connection.send_error(msg["id"], "meal_guide_failed", str(error))


@websocket_api.websocket_command({
    vol.Required("type"): "calee/meal_plan/swap",
    vol.Required("draft_id"): DRAFT_ID,
    vol.Required("key"): PLAN_KEY,
    vol.Optional("recipe_id"): RECIPE_ID,
})
@websocket_api.async_response
async def swap(hass: HomeAssistant, connection, msg) -> None:
    try:
        result = await _planner(hass).swap(connection.user.id, msg["draft_id"], msg["key"], msg.get("recipe_id"))
        connection.send_result(msg["id"], result)
    except HomeAssistantError as error:
        connection.send_error(msg["id"], "meal_plan_swap_failed", str(error))


COMMANDS = (draft, week, shopping_review, publish, cooking_guide, swap)

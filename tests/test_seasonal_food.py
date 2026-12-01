"""Locale resolution and seasonal ranking regressions."""

from datetime import date
from unittest.mock import AsyncMock

import pytest

from custom_components.calee.recipes import RecipeLibrary
from custom_components.calee.seasonal_food import food_settings, seasonal_produce


def test_country_defaults_to_home_assistant_and_manual_settings_override(hass):
    hass.config.country = "AU"
    assert seasonal_produce(food_settings(hass, {}), date(2026, 12, 1)).season == "summer"
    hass.config.country = "US"
    assert seasonal_produce(food_settings(hass, {}), date(2026, 12, 1)) is None
    assert seasonal_produce(food_settings(hass, {"food_country": "AU"}), date(2027, 7, 3)).season == "winter"
    assert seasonal_produce(
        food_settings(hass, {"food_country": "AU", "prefer_seasonal": False}), date(2027, 7, 3)
    ) is None


@pytest.mark.asyncio
async def test_planning_date_ranks_fresh_produce_before_result_cap(hass, monkeypatch):
    library = RecipeLibrary(hass, "test")
    request = AsyncMock(return_value={"results": [
        {"id": "test:summer", "name": "Tomato bowl", "category": "dinner",
         "ingredient_names": ["fresh cherry tomatoes", "red bell peppers", "dried strawberries"]},
        {"id": "test:winter", "name": "Pumpkin soup", "category": "dinner",
         "ingredient_names": ["butternut pumpkin", "leeks", "tomato puree"]},
    ]})
    monkeypatch.setattr(library, "_request", request)
    settings = food_settings(hass, {"food_country": "AU"})

    summer = await library.search("", suggestions=True, produce=seasonal_produce(settings, date(2026, 12, 1)))
    assert request.await_args.args[1] == {"limit": "50", "category": "dinner"}
    assert summer[0]["name"] == "Tomato bowl"
    assert summer[0]["seasonal_matches"] == ["capsicum", "tomato"]

    winter = await library.search("", suggestions=True, produce=seasonal_produce(settings, date(2027, 7, 4)))
    assert winter[0]["name"] == "Pumpkin soup"
    assert winter[0]["seasonal_matches"] == ["leek", "pumpkin"]

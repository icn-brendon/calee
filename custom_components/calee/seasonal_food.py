"""Country-level seasonal produce matching for recipe suggestions."""

from __future__ import annotations

import re
from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date
from typing import Any

from homeassistant.core import HomeAssistant

# A selective national guide, not a guarantee of local supply.
# Sources: https://www.sustainabletable.org.au/journal/seasonal-produce-guide
# and https://slhd.health.nsw.gov.au/yhunger/brainfood/seasonal-fruit-vegetable-guide
AU_PRODUCE = {
    "summer": frozenset((
        "apricot", "asparagus", "blueberry", "capsicum", "cherry", "cucumber", "eggplant",
        "mango", "nectarine", "peach", "rockmelon", "strawberry", "sweetcorn", "tomato",
        "watermelon", "zucchini",
    )),
    "autumn": frozenset((
        "apple", "beetroot", "bok choy", "broccoli", "capsicum", "eggplant", "fig", "fennel",
        "grape", "kiwifruit", "mushroom", "parsnip", "pear", "pomegranate", "pumpkin",
        "sweet potato", "tomato", "zucchini",
    )),
    "winter": frozenset((
        "bok choy", "broccoli", "brussels sprout", "cabbage", "cauliflower", "fennel",
        "grapefruit", "kale", "leek", "mandarin", "parsnip", "pumpkin", "silverbeet",
        "spinach", "sweet potato", "turnip",
    )),
    "spring": frozenset((
        "asparagus", "bok choy", "broad bean", "broccoli", "fennel", "leek", "mango",
        "mushroom", "pea", "rhubarb", "silverbeet", "spinach", "strawberry", "zucchini",
    )),
}
SEASONS = ("summer", "autumn", "winter", "spring")
ALIASES = {
    "capsicum": ("bell pepper", "bell peppers", "capsicum", "capsicums"),
    "bok choy": ("bok choy", "pak choi", "pak choy"),
    "eggplant": ("eggplant", "eggplants", "aubergine", "aubergines"),
    "kiwifruit": ("kiwifruit", "kiwi fruit"),
    "rockmelon": ("rockmelon", "rockmelons", "cantaloupe", "cantaloupes"),
    "silverbeet": ("silverbeet", "chard"),
    "sweetcorn": ("sweetcorn", "sweet corn", "corn on the cob", "fresh corn"),
    "tomato": ("tomato", "tomatoes"),
    "zucchini": ("zucchini", "zucchinis", "courgette", "courgettes"),
}
PRESERVED = re.compile(
    r"\b(?:canned|tinned|dried|frozen|pickled|preserved|passata|jam|paste|powder|juice|"
    r"sauce|stock|flour|pur[ée]e)\b"
)


def food_settings(hass: HomeAssistant, options: Mapping[str, Any]) -> dict[str, Any]:
    """Resolve the household choice using Home Assistant's country setting."""
    home = (hass.config.country or "").upper()
    override = options.get("food_country", "")
    return {
        "food_country": override,
        "home_country": home,
        "prefer_seasonal": options.get("prefer_seasonal", True),
    }


@dataclass(frozen=True)
class SeasonalProduce:
    """The Australian produce guide for a given season."""

    season: str

    def matches(self, ingredients: list[str]) -> list[str]:
        matches = set()
        for ingredient in ingredients:
            words = " " + " ".join(re.findall(r"[\w]+", ingredient.casefold())) + " "
            words = re.sub(r"\b(?:cherry|grape|plum) (?=tomato(?:es)?\b)", "", words)
            if PRESERVED.search(words):
                continue
            for produce in AU_PRODUCE[self.season]:
                plural = produce[:-1] + "ies" if produce.endswith("berry") else produce + "s"
                if any(f" {alias} " in words for alias in ALIASES.get(produce, (produce, plural))):
                    matches.add(produce)
        return sorted(matches)


def seasonal_produce(settings: Mapping[str, Any], when: date) -> SeasonalProduce | None:
    """Use the requested date and refrain from guessing for unsupported locales."""
    country = settings["food_country"] or settings["home_country"]
    if not settings["prefer_seasonal"] or country != "AU":
        return None
    return SeasonalProduce(SEASONS[(when.month % 12) // 3])

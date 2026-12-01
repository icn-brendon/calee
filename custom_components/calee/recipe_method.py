"""Estimate cooking complexity from the published method."""

import re

COMPLEXITIES = ("easy", "moderate", "involved", "unrated")
COOKING_ACTION = re.compile(
    r"\b(?:add|bake|beat|blend|boil|broil|brown|brush|chill|chop|coat|combine|cook|crush|"
    r"cut|dice|drain|drizzle|fold|fry|grate|grill|heat|knead|layer|mash|melt|mix|peel|"
    r"poach|pour|press|puree|purée|rinse|roast|roll|rub|sauté|saute|sear|season|simmer|"
    r"slice|soak|spread|sprinkle|squeeze|steam|stir|strain|toast|toss|whip|whisk|wrap)\b"
)
TECHNIQUES = {
    "tempering": r"\btemper(?:ing)?\b",
    "laminating dough": r"\blaminat(?:e|ing)\b",
    "kneading": r"\bknead(?:ing)?\b",
    "deep frying": r"\bdeep[- ]fr(?:y|ying)\b",
    "emulsifying": r"\bemulsif(?:y|ying)\b",
    "whipping to peaks": r"\b(?:soft|stiff) peaks\b",
}


def estimate_complexity(steps: list[str], ingredients: list) -> dict[str, str]:
    method = " ".join(steps).lower()
    techniques = [name for name, pattern in TECHNIQUES.items() if re.search(pattern, method)]
    if not ingredients or len(method.split()) < 8 or not (COOKING_ACTION.search(method) or techniques):
        return {"level": "unrated", "reason": "Too little method or ingredient information to estimate."}
    level = "easy"
    if len(steps) >= 9 or len(techniques) >= 2:
        level = "involved"
    elif len(steps) >= 5 or techniques or len(ingredients) >= 10:
        level = "moderate"
    reason = f"{len(steps)} published step{'s' if len(steps) != 1 else ''} and {len(ingredients)} ingredient entries"
    if techniques:
        reason += ", including " + " and ".join(techniques)
    return {"level": level, "reason": reason + "."}

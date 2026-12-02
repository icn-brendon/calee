"""Build Calee's English recipe snapshot from pinned upstream downloads.

usage: build_recipe_catalog.py ORC_CORE_JSONL ORC_ENGLISH_JSONL UNITOOLS_JSON OUTPUT
"""

import gzip
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

CC_BY_SA = "https://creativecommons.org/licenses/by-sa/4.0/"
UNITOOLS_URL = "https://theunitools.com/en/data"
CUISINES = {
    "AU": "australian", "CN": "chinese", "GR": "greek", "IN": "indian",
    "ID": "indonesian", "IT": "italian", "JP": "japanese", "KR": "korean",
    "MX": "mexican", "MY": "malaysian", "PH": "filipino", "PT": "portuguese",
    "SG": "singaporean", "ES": "spanish", "TH": "thai", "TR": "turkish",
    "VN": "vietnamese", **dict.fromkeys(("IL", "IQ", "IR", "JO", "LB", "PS", "SY"), "middle_eastern"),
}
PHOTO_LICENSES = {
    "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
    "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/",
    **{
        f"CC {label} {version}": f"https://creativecommons.org/licenses/{slug}/{version}/"
        for label, slug in (("BY", "by"), ("BY-SA", "by-sa"))
        for version in ("2.0", "2.5", "3.0", "4.0")
    },
}
PHOTO_SOURCES = {"pad-krapow-moo": "https://commons.wikimedia.org/wiki/File:Kraphao_moo.jpg"}


def json_lines(path):
    with Path(path).open(encoding="utf-8") as stream:
        yield from (json.loads(line) for line in stream if line.strip())


def open_recipe_corpus(core, english):
    text = {row["id"]: row for row in json_lines(english)}
    for row in json_lines(core):
        translation = text.get(row["id"])
        if not translation:
            continue
        provenance = row["provenance"]
        if provenance["license"] != "CC-BY-SA-4.0":
            raise ValueError(f"Unexpected recipe licence for {row['id']}")
        site = urlsplit(provenance["url"])
        revision = provenance.get("revision")
        times = row["time_min"]
        prep, cook = times.get("prep"), times.get("cook")
        yield {
            **{key: row[key] for key in ("id", "category", "dish_type", "cuisine", "servings", "tags")},
            "name": translation["name"],
            "summary": translation.get("summary"),
            "steps": translation["steps"],
            "ingredients": [
                {**amount, "name": ingredient["name"]}
                for amount, ingredient in zip(row["ingredients"], translation["ingredients"], strict=True)
            ],
            "time_min": {"total": prep + cook if prep is not None and cook is not None else None},
            "attribution": {
                "credit": provenance["attribution"],
                "url": provenance["url"],
                "revision_url": f"{site.scheme}://{site.netloc}/w/index.php?oldid={revision}" if revision else None,
                "history_url": provenance["history_url"],
                "license_url": CC_BY_SA,
                "changes": provenance["changes"],
                "machine_translated": translation.get("machine_translated", False),
            },
        }


def unitools_recipe(row):
    category = row["category"]
    photo = row["photo"]
    if photo and photo["author"] and (license_url := PHOTO_LICENSES.get(photo["license"])):
        photo = {**photo, "license_url": license_url, "source_url": PHOTO_SOURCES.get(row["slug"], "")}
    else:
        photo = None
    tags = [diet for diet in row["diets"] if diet in ("vegetarian", "vegan")]
    if "vegan" in tags and "vegetarian" not in tags:
        tags.append("vegetarian")
    if category == "main" and row["nutritionPerServing"]["protein"] >= 25:
        tags.append("high_protein")
    return {
        "id": f"unitools:{row['slug']}",
        "name": row["name"]["en"],
        "summary": row["summary"]["en"],
        "category": {"main": "dinner", "soup": "lunch", "salad": "lunch"}.get(category, category),
        "dish_type": category,
        "cuisine": CUISINES.get(row["country"], row["country"].lower()),
        "servings": row["baseServings"],
        "time_min": {"total": row["prepMinutes"] + row["cookMinutes"]},
        "steps": [step["text"]["en"] for step in row["steps"]],
        "difficulty": {"easy": "easy", "medium": "moderate", "hard": "involved"}[row["difficulty"]],
        "tags": tags,
        "ingredients": [
            {
                "name": ingredient["name"]["en"],
                "qty": ingredient["quantity"],
                "unit": {"toTaste": "to_taste", "piece": "pcs"}.get(ingredient["unit"], ingredient["unit"]),
            }
            for ingredient in row["ingredients"]
        ],
        "photo": photo,
        "attribution": {
            "credit": "UniTools",
            "url": UNITOOLS_URL,
            "license": "CC BY-SA 4.0",
            "license_url": CC_BY_SA,
            "changes": "English edition with categories and units adapted for Calee.",
        },
    }


def main(core, english, unitools, output):
    dataset = json.loads(Path(unitools).read_text(encoding="utf-8"))
    if dataset["version"] != "2.0.0" or dataset["licenseUrl"].rstrip("/") != CC_BY_SA.rstrip("/"):
        raise ValueError("Review the UniTools version and licence before updating the catalogue.")
    rows = [unitools_recipe(row) for row in dataset["recipes"]]
    rows.extend(open_recipe_corpus(core, english))
    if len({row["id"] for row in rows}) != len(rows):
        raise ValueError("Duplicate recipe IDs")
    payload = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode()
    Path(output).write_bytes(gzip.compress(payload, mtime=0))


if __name__ == "__main__":
    main(*sys.argv[1:])

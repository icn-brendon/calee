"""Weekly recipe drafts and shared calendar publishing."""

from __future__ import annotations

import asyncio
import hashlib
import json
import re
from collections import Counter, defaultdict
from datetime import date, datetime, time, timedelta
from time import monotonic
from uuid import uuid4
from zoneinfo import ZoneInfo

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store

from .meal_schedule import alternatives, build_week, can_prep, cooking_allocation, resolve_leftovers
from .recipes import RecipeLibrary, RecipeRateLimited
from .seasonal_food import SeasonalProduce

SOURCE = "calee_meal_plan"
MEAL_TIMES = {"lunch": time(12, 0), "dinner": time(18, 0)}


def grocery_items(recipes: dict[str, dict], portions: Counter[str], group_size: int) -> list[dict]:
    """Scale by servings and combine matching units without guessing conversions."""
    rows = defaultdict(list)
    for recipe_id, count in portions.items():
        recipe = recipes[recipe_id]
        servings = recipe.get("servings")
        factor = (count * group_size) / servings if servings else count
        for ingredient in recipe["ingredients"]:
            rows[ingredient["name"].casefold()].append((ingredient, factor))

    result = []
    for group in rows.values():
        name = group[0][0]["name"]
        units = {item["unit"].lower() for item, _ in group}
        measured = len(units) == 1 and all(item["quantity"] is not None for item, _ in group)
        if measured:
            qty = round(sum(item["quantity"] * factor for item, factor in group), 4)
            unit = next(iter(units))
            unit = {"l": "L", "ml": "mL"}.get(unit, unit)
            note = ""
        else:
            qty, unit = 1, ""
            amounts = [
                f"{item['quantity'] * factor:.4g} {item['unit']}".strip()
                if item["quantity"] is not None else
                "to taste" if item["unit"] == "to_taste" else "amount unspecified"
                for item, factor in group
            ]
            note = " · " + " + ".join(amounts)
        result.append({"title": name, "quantity": qty or 0.0001, "unit": unit, "note": note})
    return sorted(result, key=lambda item: item["title"].casefold())


def _shopping_rows(groceries: list[dict], tasks) -> list[dict]:
    pending = defaultdict(list)
    for task in tasks:
        if not task.completed:
            pending[task.title.strip().casefold()].append(task)
    scales = {"g": ("mass", 1), "kg": ("mass", 1000), "ml": ("volume", 1), "l": ("volume", 1000)}
    rows = []
    for index, item in enumerate(groceries):
        matches = pending[item["title"].strip().casefold()]
        row = {**item, "key": str(index), "status": "new"}
        if matches:
            task = matches[0]
            unit = item["unit"].strip().casefold()
            existing_unit = task.unit.strip().casefold()
            dimension, factor = scales.get(unit, (unit, 1))
            existing_dimension, existing_factor = scales.get(existing_unit, (existing_unit, 1))
            row["status"] = "check"
            if len(matches) == 1:
                row.update(existing_quantity=task.quantity, existing_unit=task.unit)
                if not item["note"] and dimension == existing_dimension:
                    target = round(item["quantity"] * factor / existing_factor, 8)
                    missing = round(target - task.quantity, 8)
                    row["status"] = "top_up" if missing > 0 else "covered"
                    if missing > 0:
                        row.update(add_quantity=missing, target_quantity=target, task_id=task.id, version=task.version)
        rows.append(row)
    return rows


def _recipe_link(recipe: dict) -> str:
    return recipe.get("attribution", {}).get("url", "")


class MealPlanner:
    """Keep private drafts separate from a household's published calendar events."""

    def __init__(self, recipes: RecipeLibrary, guide_store: Store) -> None:
        self.recipes = recipes
        self._guide_store = guide_store
        self._drafts: dict[str, dict] = {}
        self._choices: dict[tuple[str, str, str, str], tuple[float, list[dict]]] = {}
        self._lock = asyncio.Lock()
        self._catalog_lock = asyncio.Lock()

    async def draft(self, user_id: str, options: dict, *, produce: SeasonalProduce | None = None) -> dict:
        kinds = [kind for kind in MEAL_TIMES if options[kind]]
        if not kinds:
            raise HomeAssistantError("Choose lunch, dinner, or both.")
        start, prep = options["start"], options["prep_date"]
        if prep and prep > start:
            raise HomeAssistantError("Choose a prep day on or before the first day of the plan.")
        if start.year > 9998:
            raise HomeAssistantError("Choose an earlier week.")
        key = (options["cuisine"], options["goal"], options.get("complexity", ""), produce.season if produce else "")
        async with self._catalog_lock:
            cached = self._choices.get(key)
            if cached and monotonic() < cached[0]:
                choices = cached[1]
            else:
                choices = await self.recipes.search(
                    "", cuisine=key[0], goal=key[1], complexity=key[2], suggestions=True, produce=produce,
                    suggestion_limit=24, meal_plan=True,
                )
                choices = [recipe for recipe in choices if recipe.get("category") in ("lunch", "dinner")]
                self._choices[key] = (monotonic() + 300, choices)
        if not choices:
            raise HomeAssistantError("No matching lunch or dinner was found in the recipes checked. Try different filters.")
        rotate = options["variation"] % len(choices)
        choices = choices[rotate:] + choices[:rotate]
        async with self._lock:
            locked = []
            if previous_id := options.get("previous_id"):
                previous = self._editable_draft(user_id, previous_id)
                keys = set(options.get("locked_keys", []))
                locked = [row for row in previous["rows"] if row["key"] in keys]
                settings = ("start", "lunch", "dinner", "portions", "prep_date", "cuisine", "goal", "complexity", "leftovers")
                if len(keys) != len(locked) or any(previous["options"].get(key) != options.get(key) for key in settings):
                    raise HomeAssistantError("The planning options changed. Start a new draft.")
            rows = build_week(start, choices, kinds, prep, leftovers=options.get("leftovers", True), locked=locked)
            draft_id = uuid4().hex
            if len(self._drafts) >= 32:
                self._drafts.pop(next(iter(self._drafts)))
            self._drafts[draft_id] = {
                "user": user_id, "rows": rows, "options": options, "written": {}, "choices": choices,
            }
            return self._preview(draft_id, rows)

    def _editable_draft(self, user_id: str, draft_id: str) -> dict:
        draft = self._drafts.get(draft_id)
        if not draft or draft["user"] != user_id:
            raise HomeAssistantError("This draft has expired. Generate a new plan.")
        if draft.get("target"):
            raise HomeAssistantError("This plan has been sent for publishing. Start a new draft to make changes.")
        return draft

    def _preview(self, draft_id: str, rows: list[dict]) -> dict:
        return {
            "id": draft_id,
            "rows": [
                {
                    "date": row["date"], "kind": row["kind"], "key": row["key"],
                    "title": row["recipe"]["name"], "url": _recipe_link(row["recipe"]),
                    "complexity": row["recipe"].get("complexity"),
                    "seasonal_matches": row["recipe"].get("seasonal_matches", []),
                    "prep": row["prep"], "leftover_of": row.get("leftover_of"),
                }
                for row in rows
            ],
        }

    async def swap(self, user_id: str, draft_id: str, key: str, recipe_id: str | None = None) -> dict:
        """Offer alternatives or replace the specified meal, retaining all other dishes."""
        async with self._lock:
            draft = self._editable_draft(user_id, draft_id)
            rows = draft["rows"]
            target = next((row for row in rows if row["key"] == key), None)
            if not target:
                raise HomeAssistantError("That meal was not found.")
            options = alternatives(draft["choices"], rows, target)
            if not recipe_id:
                return {"choices": [
                    {"id": recipe["id"], "title": recipe["name"], "minutes": recipe.get("minutes"),
                     "url": _recipe_link(recipe), "complexity": recipe.get("complexity"),
                     "photo": recipe.get("photo")}
                    for recipe in options
                ]}
            replacement = next((recipe for recipe in options if recipe["id"] == recipe_id), None)
            if not replacement:
                raise HomeAssistantError("That option changed. Open Swap again.")
            # Keep everybody else's dish and cooking assignment. If a source
            # changes, its leftover dish remains on the plan as a fresh cook.
            preferred_prep = target["prep"]
            new_target = {**target, "recipe": replacement, "leftover_of": None, "prep": preferred_prep}
            from_draft = resolve_leftovers([new_target if row is target else row for row in rows])
            if preferred_prep:
                from_draft = [
                    {**row, "prep": False}
                    if row["key"] == key and not can_prep(replacement) else row
                    for row in from_draft
                ]
            draft["rows"] = from_draft
            draft.pop("shopping_review", None)
            return self._preview(draft_id, from_draft)

    async def cooking_guide(self, event) -> dict:
        """Resolve published references and recognise the previous note format."""
        guides = await self._guide_store.async_load() or {}
        guide = guides.get(event.external_id)
        if guide:
            snapshots = guides.get("snapshots", {})
            dishes = []
            for ref in guide["dishes"]:
                recipe = snapshots.get(ref.get("snapshot")) or await self.recipes.get(ref["recipe_id"])
                dishes.append({"recipe": recipe, "portions": ref["portions"]})
            result = {"mode": guide["mode"], "dishes": dishes}
            if guide.get("from_meal"):
                result["from_meal"] = guide["from_meal"]
            return result

        prep = (event.external_id or "").endswith("|prep")
        note = event.note or ""
        mode = "prep" if prep else "serve" if "portions from meal prep on" in note else "cook"
        if prep:
            matches = re.findall(r"^(\d+) servings · ([^\n]+)\n(https://\S+)$", note, re.MULTILINE)
        else:
            portions = re.search(r"\b(\d+) portions\b", note)
            link = re.search(r"^Original recipe: (https://\S+)$", note, re.MULTILINE)
            name = event.title.partition(" · ")[2]
            matches = [(portions[1], name, link[1])] if portions and name and link else []
        dishes = []
        for quantity, name, link in matches[:7]:
            # Search by name and verify the original source link before loading a method.
            rows = await self.recipes.search(name[:160])
            recipe = next((row for row in rows if _recipe_link(row) == link), None)
            if recipe:
                dishes.append({"recipe": await self.recipes.get(recipe["id"]), "portions": int(quantity)})
        return {"mode": mode, "dishes": dishes}

    @staticmethod
    def _selected_meals(draft, store, calendar_id, keys):
        selected = set(keys)
        selection = [row for row in draft["rows"] if row["key"] in selected]
        if not selection or len(selection) != len(selected):
            raise HomeAssistantError("Select at least one meal from this draft.")
        kept, pending = [], []
        for row in selection:
            token = f"{calendar_id}|{row['key']}"
            event = store.find_event_by_source(SOURCE, token)
            if event and not event.deleted_at and draft["written"].get(token) != event.id:
                kept.append(row)
            else:
                pending.append(row)
        return selection, kept, pending

    async def _groceries(self, rows, servings):
        portions = Counter(row["recipe"]["id"] for row in rows)
        detail = {}
        retry_available = True
        for recipe_id in portions:
            try:
                detail[recipe_id] = await self.recipes.get(recipe_id)
            except RecipeRateLimited:
                if not retry_available:
                    raise
                retry_available = False
                await asyncio.sleep(10)
                detail[recipe_id] = await self.recipes.get(recipe_id)
        return grocery_items(detail, portions, servings), detail

    async def shopping_review(self, store, user_id, draft_id, keys, calendar, shopping):
        async with self._lock:
            draft = self._editable_draft(user_id, draft_id)
            _, _, pending = self._selected_meals(draft, store, calendar.id, keys)
            groceries, detail = await self._groceries(pending, draft["options"]["portions"])
            rows = _shopping_rows(groceries, store.get_active_tasks(list_id=shopping.id))
            review_id = uuid4().hex
            draft["shopping_review"] = {
                "id": review_id,
                "scope": (calendar.id, shopping.id, frozenset(keys)),
                "pending": {row["key"] for row in pending},
                "items": rows,
                "detail": detail,
            }
            return {
                "id": review_id,
                "items": [{key: value for key, value in row.items()
                           if key not in {"task_id", "version", "target_quantity"}} for row in rows],
            }

    async def publish(
        self, api, store, user_id: str, draft_id: str, keys: list[str],
        calendar, shopping, zone: ZoneInfo, *, review_id: str | None = None,
        pantry_keys: list[str] | tuple[str, ...] = (), top_up_keys: list[str] | tuple[str, ...] = (),
    ) -> dict:
        async with self._lock:
            draft = self._drafts.get(draft_id)
            if not draft or draft["user"] != user_id:
                raise HomeAssistantError("This draft has expired. Generate a new plan.")
            if draft.get("receipt"):
                return draft["receipt"]
            selection, kept, pending = self._selected_meals(draft, store, calendar.id, keys)
            opts = draft["options"]
            scope = (calendar.id, shopping.id if shopping else None, frozenset(keys))
            pantry, top_ups = set(pantry_keys), set(top_up_keys)
            signature = (*scope, review_id, frozenset(pantry), frozenset(top_ups))
            if draft.get("target", signature) != signature:
                raise HomeAssistantError("Retry with the original meals, destinations and shopping choices.")

            groceries, detail = [], {}
            if review_id:
                review = draft.get("shopping_review")
                if (not shopping or not review or review["id"] != review_id or review["scope"] != scope
                        or review["pending"] != {row["key"] for row in pending}):
                    raise HomeAssistantError("The plan changed. Review shopping again.")
                groceries, detail = review["items"], review["detail"]
                if (
                    pantry - {item["key"] for item in groceries}
                    or top_ups - {item["key"] for item in groceries if item["status"] == "top_up"}
                    or pantry & top_ups
                ):
                    raise HomeAssistantError("Review the shopping selections again.")
            elif pantry or top_ups:
                raise HomeAssistantError("Review shopping before choosing which items to buy.")
            elif shopping:
                groceries, detail = await self._groceries(pending, opts["portions"])
            draft["target"] = signature

            pending = resolve_leftovers(pending)
            prep_token = f"{calendar.id}|{opts['start']}|prep"
            existing_prep = store.find_event_by_source(SOURCE, prep_token)
            if existing_prep and not existing_prep.deleted_at and draft["written"].get(prep_token) != existing_prep.id:
                # A previously published prep block belongs to its original meals.
                # New meals must not claim portions that were never scheduled.
                pending = [{**row, "prep": False} for row in pending]
            dependents, prep_counts = cooking_allocation(pending)
            by_key = {row["key"]: row for row in pending}
            servings = opts["portions"]

            def planned_meal(row):
                source_key = row.get("leftover_of")
                prepared = bool(row["prep"] or source_key)
                amount = servings if prepared else servings * (1 + len(dependents[row["key"]]))
                guide = {
                    "mode": "serve" if prepared else "cook",
                    "dishes": [{"recipe_id": row["recipe"]["id"], "portions": amount}],
                }
                if source_key:
                    source = by_key[source_key]
                    day = date.fromisoformat(source["date"])
                    guide["from_meal"] = f"{day:%a %d %b} {source['kind']}"
                return guide

            references = {f"{calendar.id}|{row['key']}": planned_meal(row) for row in pending}
            if prep_counts and (not existing_prep or existing_prep.deleted_at):
                references[prep_token] = {
                    "mode": "prep",
                    "dishes": [
                        {"recipe_id": rid, "portions": count * servings}
                        for rid, count in prep_counts.items()
                    ],
                }
            if references:
                # Persist first: an interrupted event write can safely reuse the same external ID.
                guides = await self._guide_store.async_load() or {}
                snapshots = dict(guides.get("snapshots", {}))
                versions = {}
                for row in pending:
                    rid = row["recipe"]["id"]
                    if rid in versions:
                        continue
                    recipe = detail.get(rid) or row["recipe"]
                    if "steps" not in recipe:
                        recipe = await self.recipes.cached_detail(rid)
                    versions[rid] = None
                    if recipe and "steps" in recipe:
                        snapshot = {k: v for k, v in recipe.items() if k != "seasonal_matches"}
                        encoded = json.dumps(snapshot, sort_keys=True, separators=(",", ":"))
                        version = hashlib.sha256(encoded.encode()).hexdigest()
                        snapshots[version] = snapshot
                        versions[rid] = version
                for guide in references.values():
                    for ref in guide["dishes"]:
                        if version := versions[ref["recipe_id"]]:
                            ref["snapshot"] = version
                await self._guide_store.async_save({**guides, **references, "snapshots": snapshots})

            async def add_event(token, title, day, at, minutes, note):
                existing = store.find_event_by_source(SOURCE, token)
                if existing and not existing.deleted_at:
                    return
                begins = datetime.combine(day, at, zone)
                event = await api.async_upsert_shift(
                    calendar_id=calendar.id, external_id=token, source=SOURCE, title=title,
                    start=begins.isoformat(), end=(begins + timedelta(minutes=minutes)).isoformat(),
                    note=note, user_id=user_id,
                )
                draft["written"][token] = event.id

            if prep_counts:
                dishes = {row["recipe"]["id"]: row["recipe"] for row in pending}
                lines = [
                    f"{count * servings} servings · {dishes[rid]['name']}\n{_recipe_link(dishes[rid])}".strip()
                    for rid, count in prep_counts.items()
                ]
                await add_event(
                    prep_token, "Meal prep for the week", opts["prep_date"],
                    opts["prep_time"], opts["prep_minutes"],
                    "\n\n".join(lines) + "\n\nPortion the meals for their planned dates. Check storage guidance for each recipe.",
                )

            for row in pending:
                recipe = row["recipe"]
                kind = row["kind"]
                token = f"{calendar.id}|{row['key']}"
                guide = references[token]
                cook = guide["mode"] == "cook"
                title = f"{kind.title()} · {recipe['name']}"
                if guide.get("from_meal"):
                    note = f"Serve {servings} leftover portions set aside from {guide['from_meal']}."
                elif row["prep"]:
                    note = f"{servings} portions from meal prep on {opts['prep_date']:%a %d %b}."
                else:
                    note = f"Cook {guide['dishes'][0]['portions']} portions and serve {servings}."
                if dependents[row["key"]]:
                    dates = ", ".join(
                        f"{date.fromisoformat(dependent['date']):%a %d %b} {dependent['kind']}"
                        for dependent in dependents[row["key"]]
                    )
                    note += f" Set aside {len(dependents[row['key']]) * servings} portions for {dates}."
                if _recipe_link(recipe):
                    note += f"\n\nOriginal recipe: {_recipe_link(recipe)}"
                minutes = min(240, max(30, round(recipe.get("minutes") or 30))) if cook else 30
                await add_event(token, title, date.fromisoformat(row["date"]), opts[f"{kind}_time"], minutes, note)

            added = existing_items = changed = 0
            topped_up = draft.setdefault("topped_up", set())
            bought = draft.setdefault("groceries_written", set())
            if shopping:
                marker = f"Meal plan {opts['start']}"
                marked = {
                    task.title.casefold()
                    for task in store.get_active_tasks(list_id=shopping.id)
                    if task.note.startswith(marker)
                }
                for item in groceries:
                    key = item.get("key")
                    if key in pantry or key in topped_up:
                        continue
                    if key in top_ups:
                        task = store.get_task(item["task_id"])
                        if (
                            task and not task.deleted_at and not task.completed and task.list_id == shopping.id
                            and task.version == item["version"]
                            and task.quantity == item["existing_quantity"] and task.unit == item["existing_unit"]
                        ):
                            await api.async_update_task(
                                task_id=task.id, version=task.version, quantity=item["target_quantity"], user_id=user_id,
                            )
                            topped_up.add(key)
                        else:
                            changed += 1
                        continue
                    if item["title"] in bought:
                        added += 1
                        continue
                    if key is None and item["title"].casefold() in marked:
                        continue
                    if key is not None and item["status"] != "new":
                        existing_items += 1
                        continue
                    task = await api.async_add_task(
                        list_id=shopping.id, title=item["title"], quantity=item["quantity"],
                        unit=item["unit"], note=marker + item["note"], user_id=user_id,
                        merge_existing=False,
                    )
                    if getattr(task, "_already_on_list", False):
                        existing_items += 1
                    else:
                        bought.add(item["title"])
                        added += 1
            receipt = {
                "meals_added": sum(f"{calendar.id}|{row['key']}" in draft["written"] for row in selection),
                "meals_kept": len(kept), "prep_added": prep_token in draft["written"],
                "groceries_added": added, "groceries_already_on_list": existing_items,
            }
            if review_id:
                receipt.update(groceries_topped_up=len(topped_up), groceries_skipped=len(pantry), groceries_changed=changed)
            draft["receipt"] = receipt
            return receipt

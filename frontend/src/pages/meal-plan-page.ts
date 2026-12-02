import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/recipe-preferences.js";
import { COMPLEXITY_LABELS } from "../store/recipes.js";
import type { Recipe } from "../store/recipes.js";
import type { RecipePreferences } from "../components/recipe-preferences.js";
import type { HomeAssistant, PlannerCalendar, PlannerEvent, PlannerList, ViewType } from "../store/types.js";

type Meal = {
  date: string; kind: "lunch" | "dinner"; key: string; title: string; url: string;
  seasonal_matches?: string[];
  complexity?: Recipe["complexity"];
  prep: boolean;
  leftover_of?: string | null;
};
type Draft = { id: string; rows: Meal[] };
type SwapChoice = { id: string; title: string; minutes?: number; complexity?: Recipe["complexity"]; photo?: Recipe["photo"] };
type SwapMenu = { key: string; choices: SwapChoice[] };
type ShoppingItem = {
  key: string;
  title: string;
  quantity: number;
  unit: string;
  note: string;
  status: "new" | "covered" | "check" | "top_up";
  existing_quantity?: number;
  existing_unit?: string;
  add_quantity?: number;
};
type ShoppingReview = { id: string; items: ShoppingItem[] };
type Receipt = {
  meals_added: number;
  meals_kept: number;
  prep_added: boolean;
  groceries_added: number;
  groceries_already_on_list: number;
  groceries_topped_up?: number;
  groceries_skipped?: number;
  groceries_changed?: number;
};

function dateKey(date: Date): string {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => index ? String(part).padStart(2, "0") : String(part)).join("-");
}

function dateOffset(value: string, days: number): string {
  const date = new Date(value + "T12:00:00");
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

function nextMonday(): string {
  const today = new Date();
  return dateOffset(dateKey(today), 7 - (today.getDay() + 6) % 7);
}

function errorMessage(error: unknown): string {
  return error && typeof error === "object" && "message" in error ? String(error.message) : "Something went wrong. Try again.";
}

@customElement("calee-meal-plan-page")
export class CaleeMealPlanPage extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) calendars: PlannerCalendar[] = [];
  @property({ attribute: false }) lists: PlannerList[] = [];
  @property({ type: Number }) eventsVersion = 0;

  @state() private _start = nextMonday();
  @state() private _lunch = true;
  @state() private _dinner = true;
  @state() private _leftovers = true;
  @state() private _portions = 2;
  @state() private _batch = true;
  @state() private _prepDate = dateOffset(this._start, -1);
  @state() private _prepTime = "15:00";
  @state() private _prepMinutes = 120;
  @state() private _lunchTime = "12:00";
  @state() private _dinnerTime = "18:00";
  @state() private _calendarId = "";
  @state() private _shoppingId = "";
  @state() private _groceries = true;
  @state() private _busy = false;
  @state() private _error = "";
  @state() private _savedError = "";
  @state() private _draft?: Draft;
  @state() private _selected = new Set<string>();
  @state() private _locked = new Set<string>();
  @state() private _swapMenu?: SwapMenu;
  @state() private _receipt?: Receipt;
  @state() private _shoppingReview?: ShoppingReview;
  @state() private _pantry = new Set<string>();
  @state() private _topUps = new Set<string>();
  @state() private _saved: PlannerEvent[] = [];
  private _preferences: RecipePreferences = { cuisine: "", goal: "", complexity: "" };
  private _variation = 0;
  private _savedRequest = 0;

  static styles = css`
    :host { display: block; height: 100%; overflow: auto; background: var(--primary-background-color, #f5f6f7); }
    :host { --ink: var(--primary-text-color, #16212a); --muted: var(--secondary-text-color, #445365); --line: var(--divider-color, #ddd); --paper: var(--card-background-color, white); --accent: var(--primary-color, #08766c); }
    main { box-sizing: border-box; max-width: 1500px; margin: auto; padding: clamp(12px, 3vw, 32px); color: var(--ink); }
    header, .row, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }
    header { justify-content: space-between; margin-bottom: 14px; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: clamp(24px, 4vw, 34px); line-height: 1.15; }
    h2 { font-size: 18px; }
    h3 { font-size: 15px; }
    section { margin-bottom: 14px; }
    .surface { background: var(--paper); border: 1px solid var(--line); border-radius: 16px; padding: clamp(12px, 2vw, 22px); }
    .fields { display: grid; gap: 11px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); }
    .fields label { display: grid; align-content: start; gap: 4px; min-width: 0; }
    .row { margin: 9px 0; }
    .toggle { display: flex; align-items: center; gap: 7px; min-height: 44px; cursor: pointer; }
    input, select, button { font: inherit; }
    input[type=checkbox] { width: 18px; height: 18px; flex-shrink: 0; accent-color: var(--accent); }
    input:not([type=checkbox]), select, button {
      min-height: 44px; box-sizing: border-box; min-width: 0; padding: 7px 10px;
      background: var(--paper); color: var(--ink); border: 1px solid var(--line); border-radius: 9px;
    }
    button { cursor: pointer; font-weight: 600; }
    button:disabled { opacity: .55; cursor: default; }
    .primary { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, var(--paper)); }
    fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
    fieldset > details, .actions, .days, .targets, .muted { margin-top: 10px; }
    summary { min-height: 32px; cursor: pointer; font-weight: 650; }
    .days { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 215px), 1fr)); gap: 9px; }
    .prep-summary { margin-top: 10px; padding: 10px; border: 1px solid var(--line); border-radius: 10px; }
    .prep-summary ul { margin: 4px 0 0; padding-inline-start: 20px; }
    .day { padding: 10px; border: 1px solid var(--line); border-radius: 10px; }
    .meal { display: flex; align-items: center; gap: 4px; min-width: 0; }
    .meal + .slot-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin: 2px 0 9px; }
    .slot-actions button { min-height: 44px; padding: 4px 9px; font-size: 13px; }
    .slot-actions button[aria-pressed="true"] { border-color: var(--accent); }
    .swap-options { display: grid; gap: 6px; margin: 6px 0 11px; }
    .swap-choice { display: flex; align-items: center; gap: 8px; width: 100%; text-align: start; }
    .swap-choice img { width: 42px; height: 42px; object-fit: cover; border-radius: 6px; }
    .swap-choice small { display: block; color: var(--muted); }
    .meal-status { color: var(--muted); font-size: 13px; display: block; }
    .meal .toggle { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .meal-kind, .muted { color: var(--muted); font-size: 13px; }
    .seasonal { display: block; color: var(--success-color, #20774f); font-size: 12px; }
    .meal-kind { display: block; text-transform: capitalize; }
    a { color: var(--accent); }
    .error { color: var(--error-color, #b42332); margin: 8px 0; }
    .saved { margin: 8px 0 0; padding-inline-start: 20px; }
    .saved li { margin: 5px 0; }
    .grocery-review { margin: 16px 0; padding: clamp(12px, 2vw, 20px); border: 1px solid var(--line); border-radius: 12px; }
    .grocery-list { list-style: none; padding: 0; margin: 0; }
    .grocery-item { display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; padding: 6px 0; border-block-start: 1px solid var(--line); }
    .grocery-copy { flex: 1 1 180px; min-width: 0; overflow-wrap: anywhere; }
    .grocery-copy small { display: block; color: var(--muted); }
    .grocery-item .toggle { min-height: 44px; align-items: center; }
  `;

  protected updated(changed: PropertyValues): void {
    if (changed.has("calendars") && !this.calendars.some(item => item.id === this._calendarId)) {
      this._clearShoppingReview();
      this._calendarId = this.calendars.find(item => item.id === "family_shared")?.id ?? this.calendars[0]?.id ?? "";
    }
    if (changed.has("lists") && !this.lists.some(item => item.id === this._shoppingId && item.list_type === "shopping")) {
      this._clearShoppingReview();
      this._shoppingId = this.lists.find(item => item.list_type === "shopping")?.id ?? "";
    }
    if (changed.has("_start") || changed.has("_calendarId") || changed.has("eventsVersion")) void this._loadSaved();
  }

  private _navigate(view: ViewType): void {
    this.dispatchEvent(new CustomEvent("nav-change", { detail: { view, date: view === "calendar" ? this._start : undefined }, bubbles: true, composed: true }));
  }

  private _clearShoppingReview(): void {
    this._shoppingReview = undefined;
    this._pantry = new Set();
    this._topUps = new Set();
  }

  private _invalidate(): void {
    this._clearShoppingReview();
    this._draft = undefined;
    this._locked = new Set();
    this._swapMenu = undefined;
    this._receipt = undefined;
    this._error = "";
  }

  private _onStart(event: Event): void {
    const date = (event.target as HTMLInputElement).value;
    this._start = date;
    this._prepDate = date ? dateOffset(date, -1) : "";
    this._invalidate();
  }

  private _onPreferences(event: CustomEvent<RecipePreferences>): void {
    if (this._preferences.cuisine === event.detail.cuisine && this._preferences.goal === event.detail.goal
        && this._preferences.complexity === event.detail.complexity) return;
    this._preferences = event.detail;
    this._invalidate();
  }

  private async _loadSaved(): Promise<void> {
    const request = ++this._savedRequest;
    this._savedError = "";
    if (!this._calendarId || !this._start || !this.hass) {
      this._saved = [];
      return;
    }
    try {
      const events = await this.hass.callWS<PlannerEvent[]>({
        type: "calee/meal_plan/week", calendar_id: this._calendarId, start: this._start,
      });
      if (request === this._savedRequest) this._saved = events;
    } catch (error) {
      if (request === this._savedRequest) {
        this._saved = [];
        this._savedError = errorMessage(error);
      }
    }
  }

  private async _generate(event?: SubmitEvent, regenerate = false): Promise<void> {
    event?.preventDefault();
    if (this._busy || !this._start || (!this._lunch && !this._dinner)) return;
    this._busy = true;
    const previous = regenerate ? this._draft : undefined;
    if (!previous) this._invalidate();
    this._swapMenu = undefined;
    this._error = "";
    const { cuisine, goal, complexity } = this._preferences;
    try {
      const draft = await this.hass.callWS<Draft>({
        type: "calee/meal_plan/draft", start: this._start, lunch: this._lunch, dinner: this._dinner,
        portions: this._portions, prep_date: this._batch ? this._prepDate : null,
        prep_time: this._prepTime, prep_minutes: this._prepMinutes, lunch_time: this._lunchTime,
        dinner_time: this._dinnerTime, cuisine, goal, ...(complexity ? { complexity } : {}),
        leftovers: this._leftovers, variation: this._variation++,
        ...(previous ? { previous_id: previous.id, locked_keys: [...this._locked] } : {}),
      });
      this._draft = draft;
      this._clearShoppingReview();
      if (!previous) this._selected = new Set(draft.rows.map(row => row.key));
      await this.updateComplete;
      this.renderRoot.querySelector<HTMLElement>("#meal-review")?.focus();
    } catch (error) {
      this._error = errorMessage(error);
    } finally {
      this._busy = false;
    }
  }

  private async _reviewShopping(): Promise<void> {
    if (this._busy || !this._draft || !this._selected.size || !this._calendarId || !this._shoppingId) return;
    this._busy = true;
    this._error = "";
    this._clearShoppingReview();
    try {
      this._shoppingReview = await this.hass.callWS<ShoppingReview>({
        type: "calee/meal_plan/shopping_review", draft_id: this._draft.id, keys: [...this._selected],
        calendar_id: this._calendarId, shopping_id: this._shoppingId,
      });
      await this.updateComplete;
      this.renderRoot.querySelector<HTMLElement>("#grocery-review")?.focus();
    } catch (error) {
      this._error = errorMessage(error);
    } finally {
      this._busy = false;
    }
  }

  private async _publish(): Promise<void> {
    if (this._busy || !this._draft || !this._selected.size || !this._calendarId) return;
    const withShopping = this._groceries && this._shoppingId;
    if (withShopping && !this._shoppingReview) {
      await this._reviewShopping();
      return;
    }
    this._busy = true;
    this._error = "";
    try {
      this._receipt = await this.hass.callWS<Receipt>({
        type: "calee/meal_plan/publish", draft_id: this._draft.id, keys: [...this._selected],
        calendar_id: this._calendarId,
        ...(withShopping && this._shoppingReview ? {
          shopping_id: this._shoppingId, review_id: this._shoppingReview.id,
          pantry_keys: [...this._pantry], top_up_keys: [...this._topUps],
        } : {}),
      });
      await this._loadSaved();
    } catch (error) {
      this._error = errorMessage(error);
      if (this._error === "The plan changed. Review shopping again.") this._clearShoppingReview();
    } finally {
      this._busy = false;
    }
  }

  private _setMeal(key: string, checked: boolean): void {
    const next = new Set(this._selected);
    if (checked) next.add(key);
    else next.delete(key);
    this._selected = next;
    this._clearShoppingReview();
  }

  private _toggleLock(key: string): void {
    const next = new Set(this._locked);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    if (this._swapMenu?.key === key) this._swapMenu = undefined;
    this._locked = next;
  }

  private async _swap(key: string, recipeId?: string): Promise<void> {
    if (this._busy || !this._draft || this._locked.has(key)) return;
    if (!recipeId && this._swapMenu?.key === key) {
      this._swapMenu = undefined;
      return;
    }
    this._busy = true;
    this._error = "";
    try {
      const result = await this.hass.callWS<Draft | { choices: SwapChoice[] }>({
        type: "calee/meal_plan/swap", draft_id: this._draft.id, key,
        ...(recipeId ? { recipe_id: recipeId } : {}),
      });
      if ("rows" in result) {
        this._draft = result;
        this._clearShoppingReview();
        this._swapMenu = undefined;
      } else {
        this._swapMenu = { key, choices: result.choices };
      }
    } catch (error) {
      this._error = errorMessage(error);
      this._swapMenu = undefined;
    } finally {
      this._busy = false;
    }
  }

  private _friendlyDate(date: string): string {
    const [day] = date.split("T");
    return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date(day + "T12:00:00"));
  }

  private _chooseGrocery(item: ShoppingItem, choice: "pantry" | "top-up", checked: boolean): void {
    const pantry = new Set(this._pantry);
    const topUps = new Set(this._topUps);
    const selected = choice === "pantry" ? pantry : topUps;
    if (checked) {
      pantry.delete(item.key);
      topUps.delete(item.key);
      selected.add(item.key);
    } else {
      selected.delete(item.key);
    }
    this._pantry = pantry;
    this._topUps = topUps;
  }

  private _renderShoppingReview(review: ShoppingReview) {
    return html`
      <section class="grocery-review" aria-labelledby="grocery-review">
        <h3 id="grocery-review" tabindex="-1">Review shopping</h3>
        ${review.items.length ? html`
          <ul class="grocery-list">
            ${review.items.map(item => html`
              <li class="grocery-item">
                <div class="grocery-copy">
                  <strong>${item.title}</strong>
                  <small>${item.note ? item.note.slice(3) : `${item.quantity} ${item.unit}`.trim()}</small>
                  ${item.existing_quantity !== undefined ? html`<small>On list · ${item.existing_quantity} ${item.existing_unit}</small>` : nothing}
                  ${item.status === "check" ? html`<small>Check the amount on your list</small>` : nothing}
                </div>
                ${item.status !== "covered" ? html`
                  <label class="toggle"><input type="checkbox" aria-label=${`Already have ${item.title}`}
                    .checked=${this._pantry.has(item.key)}
                    @change=${(event: Event) => this._chooseGrocery(item, "pantry", (event.target as HTMLInputElement).checked)} /> Already have</label>
                ` : nothing}
                ${item.status === "top_up" ? html`
                  <label class="toggle"><input type="checkbox" aria-label=${`Add the missing ${item.title}`}
                    .checked=${this._topUps.has(item.key)}
                    @change=${(event: Event) => this._chooseGrocery(item, "top-up", (event.target as HTMLInputElement).checked)} />
                    Add missing ${item.add_quantity} ${item.existing_unit}</label>
                ` : nothing}
              </li>
            `)}
          </ul>
        ` : html`<p class="muted">No ingredients to add for the selected meals.</p>`}
      </section>
    `;
  }

  private _renderReview(draft: Draft) {
    const dates = [...new Set(draft.rows.map(row => row.date))];
    const shoppingLists = this.lists.filter(list => list.list_type === "shopping");
    const selectedRows = draft.rows.filter(row => this._selected.has(row.key));
    const byKey = new Map(selectedRows.map(row => [row.key, row]));
    const dinners = selectedRows.filter(row => row.kind === "dinner");
    const distinctDinners = new Set(dinners.map(row => row.title)).size;
    const dishes = new Map<string, number>();
    const reserved = new Map<string, number>();
    for (const row of selectedRows) {
      const source = row.leftover_of ? byKey.get(row.leftover_of) : undefined;
      if (source) reserved.set(source.key, (reserved.get(source.key) ?? 0) + this._portions);
      if ((source ?? row).prep) dishes.set(row.title, (dishes.get(row.title) ?? 0) + this._portions);
    }
    return html`
      <section class="surface" aria-labelledby="meal-review">
        <h2 id="meal-review" tabindex="-1">Review your week</h2>
        ${distinctDinners < dinners.length ? html`
          <p class="muted">${distinctDinners} different dinners across ${dinners.length} nights. Broaden your filters for more options.</p>
        ` : nothing}
        ${dishes.size ? html`
          <div class="prep-summary">
            <h3>${this._friendlyDate(this._prepDate)} cook-up</h3>
            <p class="muted">${this._prepTime} · ${this._prepMinutes} minutes</p>
            <ul>${[...dishes].map(([title, servings]) => html`<li>${title} · ${servings} servings</li>`)}</ul>
          </div>` : nothing}
        <fieldset ?disabled=${this._busy || !!this._receipt}>
          <div class="days">
            ${dates.map(date => html`<div class="day">
              <h3>${this._friendlyDate(date)}</h3>
              ${draft.rows.filter(row => row.date === date).map(row => {
                const source = row.leftover_of ? byKey.get(row.leftover_of) : undefined;
                const extra = reserved.get(row.key) ?? 0;
                const status = source ? `Leftovers from ${this._friendlyDate(source.date)} dinner`
                  : row.prep ? `From the cook-up${extra ? ` · set aside ${extra} portions` : ""}`
                  : extra ? `Cook ${this._portions + extra} portions · save ${extra} for lunch` : "";
                const swap = this._swapMenu?.key === row.key ? this._swapMenu : undefined;
                return html`
                <div class="meal">
                  <label class="toggle">
                    <input type="checkbox" aria-label=${`${date} ${row.kind}: ${row.title}`}
                      .checked=${this._selected.has(row.key)}
                      @change=${(e: Event) => this._setMeal(row.key, (e.target as HTMLInputElement).checked)} />
                    <span><span class="meal-kind">${row.kind}${row.complexity ? ` · ${COMPLEXITY_LABELS[row.complexity.level]}` : ""}</span>${row.title}
                      ${status ? html`<span class="meal-status">${status}</span>` : nothing}
                      ${row.seasonal_matches?.length ? html`<span class="seasonal">In season in Australia · ${row.seasonal_matches.join(", ")}</span>` : nothing}
                    </span>
                  </label>
                  ${row.url ? html`<a href=${row.url} target="_blank" rel="noopener noreferrer" aria-label=${`Open original recipe for ${row.title}`}>↗</a>` : nothing}
                </div>
                ${!this._receipt ? html`
                  <div class="slot-actions">
                    <button aria-label=${`Swap ${date} ${row.kind}`} aria-expanded=${!!swap}
                      ?disabled=${this._locked.has(row.key)}
                      @click=${() => this._swap(row.key)}>Swap</button>
                    <button aria-label=${`Keep ${date} ${row.kind}`} aria-pressed=${this._locked.has(row.key)}
                      @click=${() => this._toggleLock(row.key)}>${this._locked.has(row.key) ? "Kept" : "Keep"}</button>
                  </div>
                  ${swap ? html`
                    <div class="swap-options" role="group" aria-label=${`Alternatives for ${date} ${row.kind}`}>
                      ${swap.choices.length ? swap.choices.map(choice => html`
                        <button class="swap-choice" @click=${() => this._swap(row.key, choice.id)}>
                          ${choice.photo?.url ? html`<img src=${choice.photo.url} alt="" loading="lazy" referrerpolicy="no-referrer">` : nothing}
                          <span>${choice.title}<small>${[choice.minutes ? `${choice.minutes} min` : "", choice.complexity ? COMPLEXITY_LABELS[choice.complexity.level] : "", choice.photo?.illustration ? "AI illustration" : ""].filter(Boolean).join(" · ")}</small></span>
                        </button>
                      `) : html`<p class="muted">No other dishes match these filters.</p>`}
                    </div>
                  ` : nothing}
                ` : nothing}
                `;
              })}
            </div>`)}
          </div>
          <div class="fields targets">
            <label>Calendar
              <select .value=${this._calendarId} @change=${(e: Event) => { this._calendarId = (e.target as HTMLSelectElement).value; this._clearShoppingReview(); }}>
                <option value="">Choose a calendar</option>
                ${this.calendars.map(item => html`<option value=${item.id} ?selected=${this._calendarId === item.id}>${item.name}</option>`)}
              </select>
            </label>
            ${this._groceries && shoppingLists.length ? html`
              <label>Shopping list
                <select .value=${this._shoppingId} @change=${(e: Event) => { this._shoppingId = (e.target as HTMLSelectElement).value; this._clearShoppingReview(); }}>
                  ${shoppingLists.map(item => html`<option value=${item.id} ?selected=${this._shoppingId === item.id}>${item.name}</option>`)}
                </select>
              </label>` : nothing}
          </div>
          ${shoppingLists.length ? html`<label class="toggle"><input type="checkbox" .checked=${this._groceries}
            @change=${(e: Event) => { this._groceries = (e.target as HTMLInputElement).checked; this._clearShoppingReview(); }} /> Add ingredients to shopping</label>` : nothing}
          ${this._shoppingReview && !this._receipt ? this._renderShoppingReview(this._shoppingReview) : nothing}
          <div class="actions">
            ${!this._receipt ? html`
              <button ?disabled=${this._locked.size === draft.rows.length} @click=${() => this._generate(undefined, true)}>
                ${this._locked.size ? `Regenerate unlocked meals · ${this._locked.size} kept` : "Try different suggestions"}
              </button>
              <button class="primary" ?disabled=${!this._selected.size || !this._calendarId} @click=${this._publish}>
                ${this._busy ? "Working…" : this._groceries && this._shoppingId ? (this._shoppingReview ? "Add to calendar and shopping" : "Review shopping") : "Add to calendar"}
              </button>` : nothing}
          </div>
        </fieldset>
        ${this._error ? html`<p role="alert" class="error">${this._error}</p>` : nothing}
        ${this._receipt ? html`
          <div role="status">
            <p>${this._receipt.meals_added} meals added${this._receipt.prep_added ? " · Prep block added" : ""}${this._receipt.meals_kept ? ` · ${this._receipt.meals_kept} existing meals kept` : ""}</p>
            ${this._groceries && this._shoppingId ? html`
              <p>${this._receipt.groceries_added} groceries added · ${this._receipt.groceries_already_on_list} already on the list
                ${this._receipt.groceries_topped_up ? ` · ${this._receipt.groceries_topped_up} topped up` : ""}
                ${this._receipt.groceries_skipped ? ` · ${this._receipt.groceries_skipped} already in your pantry` : ""}</p>
              ${this._receipt.groceries_changed ? html`<p>Check ${this._receipt.groceries_changed} shopping items that changed during review.</p>` : nothing}
            ` : nothing}
          </div>
          <div class="actions">
            <button @click=${() => this._navigate("calendar")}>Open calendar</button>
            ${this._groceries && this._shoppingId ? html`<button @click=${() => this._navigate("shopping")}>Open shopping</button>` : nothing}
          </div>
        ` : nothing}
      </section>
    `;
  }

  render() {
    return html`
      <main>
        <header><h1>Plan my week</h1><button @click=${() => this._navigate("recipes")}>Back to recipes</button></header>
        <section class="surface" aria-label="Week options">
          <form @submit=${this._generate}>
            <fieldset ?disabled=${this._busy}>
              <div class="fields">
                <label>Week starts <input type="date" required .value=${this._start} @change=${this._onStart} /></label>
                <label>People per meal <input type="number" required min="1" max="24" .value=${String(this._portions)}
                  @change=${(e: Event) => { this._portions = (e.target as HTMLInputElement).valueAsNumber; this._invalidate(); }} /></label>
              </div>
              <div class="row">
                <label class="toggle"><input type="checkbox" .checked=${this._lunch}
                  @change=${(e: Event) => { this._lunch = (e.target as HTMLInputElement).checked; this._invalidate(); }} /> Lunch</label>
                <label class="toggle"><input type="checkbox" .checked=${this._dinner}
                  @change=${(e: Event) => { this._dinner = (e.target as HTMLInputElement).checked; this._invalidate(); }} /> Dinner</label>
                <label class="toggle"><input type="checkbox" .checked=${this._batch}
                  @change=${(e: Event) => { this._batch = (e.target as HTMLInputElement).checked; this._invalidate(); }} /> Batch cook</label>
                ${this._lunch && this._dinner ? html`
                  <label class="toggle"><input type="checkbox" .checked=${this._leftovers}
                    @change=${(e: Event) => { this._leftovers = (e.target as HTMLInputElement).checked; this._invalidate(); }} /> Plan leftover lunches</label>
                ` : nothing}
              </div>
              ${this._batch ? html`
                <div class="fields">
                  <label>Prep day <input type="date" required max=${this._start} .value=${this._prepDate}
                    @change=${(e: Event) => { this._prepDate = (e.target as HTMLInputElement).value; this._invalidate(); }} /></label>
                  <label>Prep starts <input type="time" required .value=${this._prepTime}
                    @change=${(e: Event) => { this._prepTime = (e.target as HTMLInputElement).value; this._invalidate(); }} /></label>
                  <label>Prep minutes <input type="number" required min="30" max="360" step="15" .value=${String(this._prepMinutes)}
                    @change=${(e: Event) => { this._prepMinutes = (e.target as HTMLInputElement).valueAsNumber; this._invalidate(); }} /></label>
                </div>
              ` : nothing}
              <details>
                <summary>Meal times</summary>
                <div class="fields">
                  ${this._lunch ? html`<label>Lunch time <input type="time" required .value=${this._lunchTime}
                    @change=${(e: Event) => { this._lunchTime = (e.target as HTMLInputElement).value; this._invalidate(); }} /></label>` : nothing}
                  ${this._dinner ? html`<label>Dinner time <input type="time" required .value=${this._dinnerTime}
                    @change=${(e: Event) => { this._dinnerTime = (e.target as HTMLInputElement).value; this._invalidate(); }} /></label>` : nothing}
                </div>
              </details>
              <calee-recipe-preferences .disabled=${this._busy} @recipe-preferences-change=${this._onPreferences}></calee-recipe-preferences>
              <div class="actions"><button class="primary" type="submit" ?disabled=${!this._lunch && !this._dinner}>${this._busy && !this._draft ? "Finding meals…" : "Suggest meals"}</button></div>
            </fieldset>
          </form>
        </section>
        ${this._error && !this._draft ? html`<p role="alert" class="error">${this._error}</p>` : nothing}
        ${this._draft ? this._renderReview(this._draft) : nothing}
        ${this._saved.length || this._savedError ? html`
          <section class="surface" aria-label="Already on the calendar">
            <h2>Already on the calendar</h2>
            ${this._savedError ? html`<p class="error" role="alert">${this._savedError}</p>` : nothing}
            <ul class="saved">
              ${this._saved.map(event => html`<li>${this._friendlyDate(event.start)} · ${event.title}</li>`)}
            </ul>
          </section>
        ` : nothing}
      </main>
    `;
  }
}

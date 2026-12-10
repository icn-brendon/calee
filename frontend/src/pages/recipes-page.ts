import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import "../components/recipe-preferences.js";
import "../components/recipe-method.js";
import type { RecipePreferences } from "../components/recipe-preferences.js";
import { iconMotionStyles } from "../styles/icon-motion.js";
import type { HomeAssistant } from "../store/types.js";

import { COMPLEXITY_LABELS, measure } from "../store/recipes.js";
import type { Recipe } from "../store/recipes.js";

const RECIPES_PER_PAGE = 12;

type Transfer = { added: string[]; already_on_list: string[]; failed: string[] };

function message(error: unknown, fallback: string): string {
  return error && typeof error === "object" && "message" in error && typeof error.message === "string"
    ? error.message
    : fallback;
}

function recipeMeta(recipe: Recipe): string {
  return [
    recipe.minutes && `${recipe.minutes} min`,
    recipe.servings && `Serves ${recipe.servings}`,
    recipe.region,
    recipe.reference && "External recipe",
  ].filter(Boolean).join(" · ");
}

@customElement("calee-recipes-page")
export class CaleeRecipesPage extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Number }) favouritesVersion = 0;
  @property() foodLocaleKey = "";

  @state() private _tab: "browse" | "favourites" = "browse";
  @state() private _query = "";
  @state() private _showSuggestions = true;
  @state() private _results: Recipe[] = [];
  @state() private _japaneseCollection: "cook" | "external" = "cook";
  @state() private _visibleRecipes = RECIPES_PER_PAGE;
  @state() private _favourites: Recipe[] = [];
  @state() private _recipe?: Recipe;
  @state() private _selected = new Set<number>();
  @state() private _searching = true;
  @state() private _opening = "";
  @state() private _saving = false;
  @state() private _transferring = false;
  @state() private _searchError = "";
  @state() private _libraryError = "";
  @state() private _detailError = "";
  @state() private _feedback?: Transfer;

  private _preferences?: RecipePreferences;
  private _preferenceTimer?: ReturnType<typeof setTimeout>;
  private _searchRequest = 0;
  private _galleryScroll = 0;
  private _openRequest = 0;
  private _favouritesRequest = 0;

  static styles = [iconMotionStyles, css`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      container-type: inline-size;
      background: var(--primary-background-color, #f7f8f6);
      color: var(--primary-text-color, #24302c);
      --recipe-paper: var(--card-background-color, #fff);
      --recipe-border: var(--divider-color, #dce4dc);
      --recipe-ink: var(--primary-text-color, #24302c);
      --recipe-muted: var(--secondary-text-color, #5c6e64);
      --recipe-accent: var(--primary-color, #087f6d);
    }
    .shell {
      box-sizing: border-box;
      max-width: 1600px;
      margin: auto;
      padding: clamp(14px, 3vw, 36px);
    }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 16px; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: clamp(24px, 4vw, 34px); letter-spacing: -.025em; }
    h2 { font-size: clamp(20px, 3vw, 26px); }
    .browse, .detail { min-width: 0; }
    .browse-controls, .detail {
      padding: clamp(12px, 2vw, 24px);
      background: var(--recipe-paper);
      border: 1px solid var(--recipe-border);
      border-radius: 18px;
    }
    .switcher, form, .actions, .detail-nav {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    form { flex-wrap: nowrap; margin-top: 12px; }
    input[type="search"] {
      min-width: 0;
      flex: 1;
      min-height: 44px;
      padding: 0 11px;
      box-sizing: border-box;
      border: 1px solid var(--recipe-border);
      border-radius: 10px;
      background: var(--recipe-paper);
      color: var(--recipe-ink);
      font: inherit;
      font-size: 16px;
    }
    button {
      min-height: 44px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      box-sizing: border-box;
      padding: 8px 12px;
      border: 1px solid var(--recipe-border);
      border-radius: 10px;
      background: var(--recipe-paper);
      color: var(--recipe-ink);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
      line-height: 1.24;
      text-decoration: none;
    }
    button:disabled { opacity: .58; cursor: default; }
    .primary {
      background: color-mix(in srgb, var(--recipe-accent) 13%, var(--recipe-paper));
      border-color: color-mix(in srgb, var(--recipe-accent) 47%, var(--recipe-border));
    }
    [aria-pressed="true"] {
      border-color: var(--recipe-accent);
      background: color-mix(in srgb, var(--recipe-accent) 8%, var(--recipe-paper));
    }
    ul { list-style: none; padding: 0; margin: 0; }
    .result-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin: 22px 0 12px;
    }
    .preferences { margin-top: 14px; }
    .recipe-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 235px), 1fr));
      gap: 12px;
      margin-top: 12px;
    }
    .recipe-list > li { min-width: 0; }
    .recipe-tile {
      width: 100%;
      height: 100%;
      min-height: 62px;
      justify-content: flex-start;
      text-align: left;
      gap: 10px;
    }
    .recipe-tile:hover:not(:disabled) { border-color: var(--recipe-accent); }
    button:focus-visible { outline: 2px solid var(--recipe-accent); outline-offset: 3px; }
    .thumbnail {
      display: block;
      flex: 0 0 56px;
      width: 56px;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 7px;
      background: var(--primary-background-color, #f7f8f6);
    }
    .thumbnail[hidden] { display: none; }
    .tile-text { min-width: 0; flex: 1; display: grid; gap: 4px; overflow-wrap: anywhere; }
    .seasonal { color: var(--success-color, #20774f); font-size: 12px; }
    .tile-arrow { color: var(--recipe-accent); }
    .meta, .muted, .attribution { color: var(--recipe-muted); font-size: 13px; font-weight: normal; }
    .muted, .error { margin-top: 10px; }
    .error { color: var(--error-color, #ad333a); }

    .detail { max-width: 1180px; margin-inline: auto; }
    .detail-nav { justify-content: space-between; margin-bottom: 16px; }
    .back-arrow { color: var(--recipe-accent); margin-right: 7px; }
    .heart { font-size: 1.1em; }
    .detail-title { margin-bottom: 6px; overflow-wrap: anywhere; }
    .detail-title:focus { outline: none; }
    .detail-content { display: grid; gap: 20px; align-items: start; }
    .detail-intro { min-width: 0; }
    .detail-meta { font-size: 14px; }
    .summary { max-width: 68ch; margin: 10px 0 14px; }
    .method-guide { margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--recipe-border); }
    .method-guide > h2 { margin-bottom: 12px; }
    .complexity { margin-top: 7px; }
    .ingredients-section { min-width: 0; }
    figure { margin: 12px 0 0; }
    figure img {
      display: block;
      width: 100%;
      aspect-ratio: 4 / 3;
      max-height: 440px;
      object-fit: cover;
      border-radius: 12px;
    }
    figcaption { margin-top: 6px; }
    .source-method { margin-top: 14px; }
    .source-method a { color: var(--recipe-accent); }
    .ingredients { border-top: 1px solid var(--recipe-border); margin: 12px 0; }
    .ingredients label {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 9px;
      padding: 7px 4px;
      min-height: 44px;
      box-sizing: border-box;
      cursor: pointer;
      border-bottom: 1px solid var(--recipe-border);
    }
    .ingredients input { width: 19px; height: 19px; accent-color: var(--recipe-accent); }
    .ingredients span:first-of-type { overflow-wrap: anywhere; }
    .ingredients .amount { text-align: right; color: var(--recipe-muted); }
    .feedback button { margin-top: 8px; }
    .feedback { margin-top: 10px; padding: 10px; border: 1px solid var(--recipe-border); border-radius: 10px; }
    .attribution { display: grid; gap: 4px; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--recipe-border); }
    .attribution a { color: var(--recipe-accent); }
    @container (min-width: 530px) {
      .browse-controls {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      form {
        flex: 1 1 18rem;
        margin-top: 0;
      }
      .recipe-list { gap: 16px; }
      .recipe-tile:has(.thumbnail:not([hidden])) {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-rows: auto 1fr;
        align-items: start;
        gap: 0 10px;
        padding: 0;
        overflow: hidden;
      }
      .thumbnail {
        grid-column: 1 / -1;
        width: 100%;
        aspect-ratio: 16 / 10;
        border-radius: 0;
      }
      .recipe-tile:has(.thumbnail:not([hidden])) .tile-text { padding: 12px 0 14px 14px; }
      .recipe-tile:has(.thumbnail:not([hidden])) .tile-arrow { padding: 12px 14px 14px 0; }
    }
    @container (min-width: 880px) {
      .detail-content.has-image {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
        gap: clamp(20px, 4vw, 42px);
      }
    }
  `];

  connectedCallback(): void {
    super.connectedCallback();
    if (this._preferenceTimer !== undefined) void this._search();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._preferenceTimer);
  }

  protected firstUpdated(): void {
    void this._loadFavourites();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("foodLocaleKey") && changed.get("foodLocaleKey") !== undefined
        && this._showSuggestions && this._tab === "browse" && this._preferences) {
      void this._search();
    }
    if (changed.has("favouritesVersion") && changed.get("favouritesVersion") !== undefined) {
      void this._loadFavourites();
    }
  }

  private _onPreferencesChange(event: CustomEvent<RecipePreferences>): void {
    const previous = this._preferences;
    const next = event.detail;
    if (previous?.cuisine === next.cuisine && previous?.goal === next.goal && previous?.complexity === next.complexity) return;
    this._preferences = next;
    if (!previous) {
      void this._search(undefined, "");
      return;
    }
    clearTimeout(this._preferenceTimer);
    this._searchRequest++;
    this._searching = true;
    this._showSuggestions = !this._query.trim();
    this._searchError = "";
    this._preferenceTimer = setTimeout(() => void this._search(), 300);
  }

  private _backToSuggestions(): void {
    this._query = "";
    void this._search();
  }

  private async _search(event?: SubmitEvent, query = this._query.trim()): Promise<void> {
    event?.preventDefault();
    clearTimeout(this._preferenceTimer);
    this._preferenceTimer = undefined;
    const request = ++this._searchRequest;
    const { cuisine, goal, complexity } = this._preferences ?? {};
    const japanese = cuisine === "japanese";
    const applyCookingFilters = !japanese || this._japaneseCollection === "cook";
    this._showSuggestions = !query;
    this._visibleRecipes = RECIPES_PER_PAGE;
    this._searching = true;
    this._searchError = "";
    try {
      const results = await this.hass.callWS<Recipe[]>({
        type: "calee/recipes/search", limit: japanese ? 200 : 48,
        ...(japanese ? { collection: this._japaneseCollection } : {}),
        ...(query ? { query } : { suggestions: true }),
        ...(cuisine ? { cuisine } : {}),
        ...(applyCookingFilters && goal ? { goal } : {}),
        ...(applyCookingFilters && complexity ? { complexity } : {}),
      });
      if (request === this._searchRequest) this._results = results;
    } catch (error) {
      if (request !== this._searchRequest) return;
      this._searchError = message(error, "Recipe search is unavailable.");
      this._results = [];
    } finally {
      if (request === this._searchRequest) this._searching = false;
    }
  }

  private _selectJapaneseCollection(value: "cook" | "external"): void {
    if (this._japaneseCollection !== value) {
      this._japaneseCollection = value;
      void this._search();
    }
  }

  private async _loadFavourites(): Promise<void> {
    const request = ++this._favouritesRequest;
    try {
      const recipes = await this.hass.callWS<Recipe[]>({ type: "calee/recipes/favourites" });
      if (request === this._favouritesRequest) {
        this._favourites = recipes;
        this._libraryError = "";
      }
    } catch (error) {
      if (request === this._favouritesRequest) {
        this._libraryError = message(error, "Could not load favourites.");
      }
    }
  }

  private async _selectRecipe(id: string): Promise<void> {
    const request = ++this._openRequest;
    this._opening = id;
    this._detailError = "";
    this._feedback = undefined;
    try {
      const recipe = await this.hass.callWS<Recipe>({ type: "calee/recipes/get", recipe_id: id });
      if (request === this._openRequest) {
        this._galleryScroll = this.scrollTop;
        this._recipe = recipe;
        this._selected = new Set(recipe.ingredients.map((_, index) => index));
        await this.updateComplete;
        if (request === this._openRequest) {
          this.scrollTop = 0;
          this.renderRoot.querySelector<HTMLElement>(".detail-title")?.focus({ preventScroll: true });
        }
      }
    } catch (error) {
      if (request === this._openRequest) this._detailError = message(error, "Could not open the recipe.");
    } finally {
      if (request === this._openRequest) this._opening = "";
    }
  }

  private async _backToRecipes(): Promise<void> {
    const recipeId = this._recipe?.id;
    this._openRequest++;
    this._opening = "";
    this._recipe = undefined;
    this._detailError = "";
    await this.updateComplete;
    this.scrollTop = this._galleryScroll;
    if (recipeId) {
      const tile = this.renderRoot.querySelector<HTMLElement>(`[data-recipe-id="${CSS.escape(recipeId)}"]`);
      const heading = this.renderRoot.querySelector<HTMLElement>(".gallery-title");
      (tile ?? heading)?.focus({ preventScroll: true });
    }
  }

  private _switchTab(tab: "browse" | "favourites"): void {
    this._openRequest++;
    this._opening = "";
    this._detailError = "";
    this._tab = tab;
  }

  private async _toggleFavourite(recipe: Recipe): Promise<void> {
    this._saving = true;
    this._detailError = "";
    const request = ++this._favouritesRequest;
    try {
      const recipes = await this.hass.callWS<Recipe[]>({
        type: "calee/recipes/set_favourite",
        recipe_id: recipe.id,
        selected: !this._favourites.some((item) => item.id === recipe.id),
      });
      if (request === this._favouritesRequest) this._favourites = recipes;
    } catch (error) {
      if (this._recipe?.id === recipe.id) this._detailError = message(error, "Could not save the favourite.");
    } finally {
      this._saving = false;
    }
  }

  private _selectIngredient(index: number, selected: boolean): void {
    const next = new Set(this._selected);
    if (selected) next.add(index);
    else next.delete(index);
    this._selected = next;
  }

  private async _transfer(recipe: Recipe): Promise<void> {
    if (this._transferring || this._selected.size === 0) return;
    this._transferring = true;
    this._feedback = undefined;
    this._detailError = "";
    try {
      const result = await this.hass.callWS<Transfer>({
        type: "calee/recipes/add_ingredients", recipe_id: recipe.id, selected: [...this._selected],
      });
      if (this._recipe?.id === recipe.id) this._feedback = result;
    } catch (error) {
      if (this._recipe?.id === recipe.id) this._detailError = message(error, "Could not add ingredients.");
    } finally {
      this._transferring = false;
    }
  }

  private _renderThumbnail(recipe: Recipe) {
    return recipe.photo.url ? keyed(recipe.photo.url, html`
      <img class="thumbnail" src=${recipe.photo.url} alt="" loading="lazy" decoding="async"
        referrerpolicy="no-referrer"
        @error=${(event: Event) => { (event.currentTarget as HTMLImageElement).hidden = true; }} />
    `) : nothing;
  }

  private _renderDetail(recipe: Recipe) {
    const favourite = this._favourites.some((item) => item.id === recipe.id);
    const { photo, attribution } = recipe;
    return html`
      <section class="detail" aria-label="Recipe details">
        <div class="detail-nav">
          <button @click=${this._backToRecipes}>
            <span class="back-arrow" data-motion-icon="back" aria-hidden="true">←</span>Back to recipes
          </button>
          <button aria-pressed=${favourite} ?disabled=${this._saving}
            @click=${() => this._toggleFavourite(recipe)}>
            <span class="heart" data-motion-icon ?data-motion-enter=${favourite} aria-hidden="true">${favourite ? "♥" : "♡"}</span>&nbsp;
            ${favourite ? "Favourited" : "Save favourite"}
          </button>
        </div>
        <div class="detail-content ${photo.url ? "has-image" : ""}">
          <div class="detail-intro">
            <h1 class="detail-title" tabindex="-1">${recipe.name}</h1>
            ${recipeMeta(recipe) ? html`<p class="meta detail-meta">${recipeMeta(recipe)}</p>` : nothing}
            ${recipe.complexity && !recipe.reference ? html`<p class="meta complexity">
              <strong>${COMPLEXITY_LABELS[recipe.complexity.level]}</strong> · ${recipe.complexity.reason}
            </p>` : nothing}
            ${recipe.steps?.length ? html`<p class="source-method"><button @click=${() => {
              const guide = this.renderRoot.querySelector<HTMLElement>("#recipe-guide");
              guide?.scrollIntoView({ block: "start" });
              guide?.focus({ preventScroll: true });
            }}>Go to cooking guide</button></p>` : nothing}
            ${recipe.summary ? html`<p class="summary">${recipe.summary}</p>` : nothing}
            ${photo.url ? html`
              <figure>
                <img src=${photo.url} alt=${recipe.name} decoding="async" referrerpolicy="no-referrer"
                  @error=${(event: Event) => {
                    (event.currentTarget as HTMLImageElement).closest("figure")?.setAttribute("hidden", "");
                  }} />
                <figcaption class="meta">
                  ${photo.source_url ? html`<a href=${photo.source_url} target="_blank" rel="noopener noreferrer">Dish photo</a>`
                    : photo.illustration ? "AI illustration" : "Dish photo"}
                  ${photo.credit ? ` · ${photo.credit}` : ""}
                  ${photo.license_url ? html` · <a href=${photo.license_url} target="_blank" rel="noopener noreferrer">${photo.license}</a>`
                    : photo.license ? ` · ${photo.license}` : ""}
                </figcaption>
              </figure>` : nothing}
            ${attribution.url ? html`
              <p class="source-method"><a href=${attribution.url} target="_blank" rel="noopener noreferrer">${attribution.credit === "UniTools" ? "View the UniTools dataset"
                : attribution.credit === "Calee contributors" ? "View another version" : "Read the original recipe and method"}</a></p>
            ` : nothing}
          </div>
          ${!recipe.reference ? html`<div class="ingredients-section">
            <h2>Ingredients</h2>
            ${recipe.ingredients.length ? html`
              <ul class="ingredients">
                ${recipe.ingredients.map((ingredient, index) => html`
                  <li><label>
                    <input type="checkbox" .checked=${this._selected.has(index)} ?disabled=${this._transferring}
                      @change=${(event: Event) => this._selectIngredient(index, (event.target as HTMLInputElement).checked)} />
                    <span>${ingredient.name}</span><span class="amount">${measure(ingredient)}</span>
                  </label></li>
                `)}
              </ul>
              <div class="actions">
                <button @click=${() => (this._selected = new Set())} ?disabled=${this._transferring || !this._selected.size}>Clear selection</button>
                ${this._selected.size !== recipe.ingredients.length ? html`
                  <button @click=${() => (this._selected = new Set(recipe.ingredients.map((_, index) => index)))}
                    ?disabled=${this._transferring}>Select all</button>` : nothing}
                <button class="primary" ?disabled=${this._transferring || !this._selected.size}
                  @click=${() => this._transfer(recipe)}>${this._transferring ? "Adding…" : `Add ${this._selected.size} to shopping`}</button>
              </div>
            ` : html`<p class="muted">Open the source recipe for the ingredients.</p>`}
            ${this._feedback ? html`
              <div class="feedback" role="status">
                <p>Added ${this._feedback.added.length} · Already on list ${this._feedback.already_on_list.length}</p>
                ${this._feedback.failed.length ? html`<p>Could not add ${this._feedback.failed.join(", ")}. You can retry.</p>` : nothing}
                <button @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
                  detail: { view: "shopping" }, bubbles: true, composed: true,
                }))}>Open shopping list</button>
              </div>
            ` : nothing}
            ${this._detailError ? html`<p class="error" role="alert">${this._detailError}</p>` : nothing}
          </div>` : nothing}
        </div>
        ${!recipe.reference ? html`<section class="method-guide" aria-labelledby="recipe-guide">
          <h2 id="recipe-guide" tabindex="-1">Cooking guide</h2>
          <calee-recipe-method .recipe=${recipe}></calee-recipe-method>
        </section>` : nothing}
        <footer class="attribution">
          <p>${attribution.credit}${attribution.translated ? " · Machine translated" : ""}</p>
          ${attribution.license_url ? html`<p>
            ${attribution.revision_url ? html`<a href=${attribution.revision_url} target="_blank" rel="noopener noreferrer">Revision</a> · ` : nothing}
            ${attribution.history_url ? html`<a href=${attribution.history_url} target="_blank" rel="noopener noreferrer">History</a> · ` : nothing}
            <a href=${attribution.license_url} target="_blank" rel="noopener noreferrer">${attribution.license}</a>
          </p>` : nothing}
          ${attribution.changes ? html`<p>${attribution.changes}</p>` : nothing}
        </footer>
      </section>
    `;
  }

  render() {
    if (this._recipe) return html`<main class="shell">${this._renderDetail(this._recipe)}</main>`;

    const showingFavourites = this._tab === "favourites";
    const list = showingFavourites ? this._favourites : this._results;
    const visible = showingFavourites ? list : list.slice(0, this._visibleRecipes);
    const error = showingFavourites ? this._libraryError : this._searchError;
    const japanese = this._preferences?.cuisine === "japanese";
    const resultsHeading = showingFavourites ? "Saved recipes" : !this._showSuggestions ? "Search results"
      : japanese ? "Japanese recipes" : "Top suggestions";
    return html`
      <main class="shell">
        <header>
          <h1 class="gallery-title" tabindex="-1">Recipes</h1>
          <button class="primary" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
            detail: { view: "meal-plan" }, bubbles: true, composed: true,
          }))}>Plan my week</button>
        </header>
        <section class="browse" aria-label="Find recipes">
          <div class="browse-controls">
            <div class="switcher">
              <button aria-pressed=${!showingFavourites} @click=${() => this._switchTab("browse")}>Browse</button>
              <button aria-pressed=${showingFavourites} @click=${() => this._switchTab("favourites")}>Favourites</button>
            </div>
            ${!showingFavourites ? html`
              <form @submit=${this._search}>
                <input type="search" aria-label="Search recipes" placeholder="Search recipes" maxlength="160"
                  .value=${this._query} @input=${(event: Event) => (this._query = (event.target as HTMLInputElement).value)} />
                <button class="primary" type="submit">Search</button>
              </form>
            ` : nothing}
          </div>
          ${!showingFavourites ? html`
            <div class="preferences">
              <calee-recipe-preferences
                .selection=${this._preferences}
                .showCookingFilters=${!japanese || this._japaneseCollection === "cook"}
                @recipe-preferences-change=${this._onPreferencesChange}
              ></calee-recipe-preferences>
            </div>
          ` : nothing}
          ${!showingFavourites && japanese ? html`
            <div class="switcher" role="group" aria-label="Japanese recipe collection">
              <button aria-pressed=${this._japaneseCollection === "cook"} @click=${() => this._selectJapaneseCollection("cook")}>Cook in Calee</button>
              <button aria-pressed=${this._japaneseCollection === "external"} @click=${() => this._selectJapaneseCollection("external")}>Regional and external recipes</button>
            </div>
          ` : nothing}
          <div class="result-header">
            <h2>${resultsHeading}</h2>
            ${!showingFavourites && !this._showSuggestions ? html`
              <button @click=${this._backToSuggestions}>Back to suggestions</button>
            ` : nothing}
          </div>
          ${error ? html`<p class="error" role="alert">${error}</p>` : nothing}
          ${this._detailError ? html`<p class="error" role="alert">${this._detailError}</p>` : nothing}
          ${this._searching && !showingFavourites ? html`<p class="muted" role="status">Finding recipes…</p>`
            : list.length ? html`
              <ul class="recipe-list">
                ${visible.map((recipe) => html`
                  <li><button class="recipe-tile" data-recipe-id=${recipe.id}
                    ?disabled=${this._opening === recipe.id} aria-busy=${this._opening === recipe.id}
                    @click=${() => this._selectRecipe(recipe.id)}>
                    ${this._renderThumbnail(recipe)}
                    <span class="tile-text">${recipe.name}
                      ${recipeMeta(recipe) ? html`<span class="meta">${recipeMeta(recipe)}</span>` : nothing}
                      ${recipe.complexity && !recipe.reference ? html`<span class="meta">${COMPLEXITY_LABELS[recipe.complexity.level]}</span>` : nothing}
                      ${recipe.seasonal_matches?.length ? html`<span class="seasonal">In season in Australia · ${recipe.seasonal_matches.join(", ")}</span>` : nothing}
                      ${recipe.photo.url ? html`<span class="meta">${recipe.photo.illustration ? "AI illustration" : "Dish photo"}</span>` : nothing}
                    </span>
                    <span class="tile-arrow" aria-hidden="true">›</span>
                  </button></li>
                `)}
              </ul>
              ${list.length > visible.length ? html`<div class="result-header">
                <button @click=${() => { this._visibleRecipes += RECIPES_PER_PAGE; }}>Show more recipes</button>
              </div>` : nothing}` : !error ? html`
                <p class="muted">${showingFavourites ? "Save a recipe to find it here."
                  : "No recipes match these filters."}</p>` : nothing}
        </section>
      </main>
    `;
  }
}

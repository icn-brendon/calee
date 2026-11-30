import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { iconMotionStyles } from "../styles/icon-motion.js";
import type { HomeAssistant } from "../store/types.js";

type Ingredient = { name: string; quantity: number | null; unit: string };
type Recipe = {
  id: string;
  name: string;
  summary: string;
  servings: number | null;
  minutes: number | null;
  ingredients: Ingredient[];
  photo: { url: string; credit: string; license: string; illustration: boolean };
  attribution: {
    credit: string;
    url: string;
    revision_url: string;
    history_url: string;
    license: string;
    license_url: string;
    changes: string;
    translated: boolean;
  };
};
type Transfer = { added: string[]; already_on_list: string[]; failed: string[] };

function message(error: unknown, fallback: string): string {
  return error && typeof error === "object" && "message" in error && typeof error.message === "string"
    ? error.message
    : fallback;
}

function measure(ingredient: Ingredient): string {
  if (ingredient.unit === "to_taste") return "To taste";
  return ingredient.quantity == null ? "" : [ingredient.quantity, ingredient.unit].filter(Boolean).join(" ");
}

function recipeMeta(recipe: Recipe): string {
  return [
    recipe.minutes && `${recipe.minutes} min`,
    recipe.servings && `Serves ${recipe.servings}`,
  ].filter(Boolean).join(" · ");
}

@customElement("calee-recipes-page")
export class CaleeRecipesPage extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Number }) favouritesVersion = 0;

  @state() private _tab: "browse" | "favourites" = "browse";
  @state() private _query = "";
  @state() private _showingImageBrowse = true;
  @state() private _results: Recipe[] = [];
  @state() private _favourites: Recipe[] = [];
  @state() private _recipe?: Recipe;
  @state() private _selected = new Set<number>();
  @state() private _searching = false;
  @state() private _opening = "";
  @state() private _saving = false;
  @state() private _transferring = false;
  @state() private _searchError = "";
  @state() private _libraryError = "";
  @state() private _detailError = "";
  @state() private _feedback?: Transfer;
  @state() private _mobileDetail = false;

  private _openRequest = 0;
  private _favouritesRequest = 0;

  static styles = [iconMotionStyles, css`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      background: var(--primary-background-color, #f7f8f6);
      color: var(--primary-text-color, #24302c);
      --recipe-paper: var(--card-background-color, #fff);
      --recipe-border: var(--divider-color, #dce4dc);
      --recipe-ink: var(--primary-text-color, #24302c);
      --recipe-muted: var(--secondary-text-color, #5c6e64);
      --recipe-accent: var(--primary-color, #087f6d);
    }
    .shell { max-width: 1220px; margin: auto; padding: clamp(14px, 3vw, 28px); }
    header { margin-bottom: 16px; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: clamp(24px, 4vw, 34px); letter-spacing: -.025em; }
    h2 { font-size: clamp(20px, 3vw, 26px); }
    .layout { display: grid; grid-template-columns: minmax(255px, .86fr) minmax(0, 1.5fr); gap: 16px; align-items: start; }
    .browse, .detail {
      min-width: 0;
      padding: clamp(12px, 2vw, 20px);
      background: var(--recipe-paper);
      border: 1px solid var(--recipe-border);
      border-radius: 18px;
    }
    .switcher, form, .actions, .detail-nav { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    form { flex-wrap: nowrap; margin: 12px 0; }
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
    button, .button {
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
    [aria-pressed="true"], .recipe-tile.current {
      border-color: var(--recipe-accent);
      background: color-mix(in srgb, var(--recipe-accent) 8%, var(--recipe-paper));
    }
    ul { list-style: none; padding: 0; margin: 0; }
    .recipe-list { display: grid; gap: 7px; margin-top: 10px; }
    .recipe-tile { width: 100%; min-height: 55px; justify-content: flex-start; text-align: left; gap: 10px; }
    .thumbnail {
      flex: 0 0 clamp(52px, 10vw, 72px);
      width: clamp(52px, 10vw, 72px);
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 8px;
      background: var(--primary-background-color, #f7f8f6);
    }
    .thumbnail[hidden] { display: none; }
    .tile-text { min-width: 0; flex: 1; display: grid; gap: 3px; overflow-wrap: anywhere; }
    .tile-arrow { color: var(--recipe-accent); }
    .meta, .muted, .attribution { color: var(--recipe-muted); font-size: 13px; font-weight: normal; }
    .muted, .error { margin-top: 10px; }
    .error { color: var(--error-color, #ad333a); }
    .detail-nav { justify-content: space-between; margin-bottom: 12px; }
    .detail-nav .mobile-back { display: none; }
    .heart { font-size: 1.1em; }
    .summary { margin: 10px 0 14px; }
    figure { margin: 0 0 16px; }
    figure img { display: block; width: 100%; max-height: 245px; object-fit: cover; border-radius: 12px; }
    figcaption { margin-top: 4px; }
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
    @media (max-width: 660px) {
      .layout { grid-template-columns: 1fr; gap: 10px; }
      .layout:not(.mobile-detail) .detail, .mobile-detail .browse { display: none; }
      .detail-nav .mobile-back { display: inline-flex; }
    }
  `];

  protected firstUpdated(): void {
    void this._search();
    void this._loadFavourites();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("favouritesVersion") && changed.get("favouritesVersion") !== undefined) {
      void this._loadFavourites();
    }
  }

  private async _search(event?: SubmitEvent): Promise<void> {
    event?.preventDefault();
    if (this._searching) return;
    this._searching = true;
    this._searchError = "";
    const query = this._query.trim();
    try {
      this._results = await this.hass.callWS({ type: "calee/recipes/search", query });
      this._showingImageBrowse = !query;
    } catch (error) {
      this._searchError = message(error, "Recipe search is unavailable.");
      this._results = [];
    } finally {
      this._searching = false;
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
      const recipe = this._favourites.find((item) => item.id === id)
        ?? await this.hass.callWS<Recipe>({ type: "calee/recipes/get", recipe_id: id });
      if (request === this._openRequest) {
        this._recipe = recipe;
        this._selected = new Set(recipe.ingredients.map((_, index) => index));
        this._mobileDetail = true;
        this.scrollTop = 0;
      }
    } catch (error) {
      if (request === this._openRequest) this._detailError = message(error, "Could not open the recipe.");
    } finally {
      if (request === this._openRequest) this._opening = "";
    }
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
      this._detailError = message(error, "Could not save the favourite.");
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
      this._detailError = message(error, "Could not add ingredients.");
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
          <button class="mobile-back" @click=${() => (this._mobileDetail = false)}>Back to recipes</button>
          <button aria-pressed=${favourite} ?disabled=${this._saving}
            @click=${() => this._toggleFavourite(recipe)}>
            <span class="heart" data-motion-icon ?data-motion-enter=${favourite} aria-hidden="true">${favourite ? "♥" : "♡"}</span>&nbsp;
            ${favourite ? "Favourited" : "Save favourite"}
          </button>
        </div>
        <h2>${recipe.name}</h2>
        ${recipeMeta(recipe) ? html`<p class="meta">${recipeMeta(recipe)}</p>` : nothing}
        ${recipe.summary ? html`<p class="summary">${recipe.summary}</p>` : nothing}
        ${photo.url ? html`
          <figure>
            <img src=${photo.url} alt=${recipe.name} loading="lazy" decoding="async" referrerpolicy="no-referrer" />
            <figcaption class="meta">${[photo.illustration ? "AI illustration" : "", photo.credit, photo.license].filter(Boolean).join(" · ")}</figcaption>
          </figure>` : nothing}
        <h3>Ingredients</h3>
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
        <footer class="attribution">
          <p>${attribution.credit}${attribution.translated ? " · Machine translated" : ""}</p>
          <p>
            ${attribution.url ? html`<a href=${attribution.url} target="_blank" rel="noopener noreferrer">Read the original recipe and method</a> · ` : nothing}
            ${attribution.revision_url ? html`<a href=${attribution.revision_url} target="_blank" rel="noopener noreferrer">Revision</a> · ` : nothing}
            ${attribution.history_url ? html`<a href=${attribution.history_url} target="_blank" rel="noopener noreferrer">History</a> · ` : nothing}
            <a href=${attribution.license_url} target="_blank" rel="noopener noreferrer">${attribution.license}</a>
          </p>
          ${attribution.changes ? html`<p>${attribution.changes}</p>` : nothing}
        </footer>
      </section>
    `;
  }

  render() {
    const showingFavourites = this._tab === "favourites";
    const list = showingFavourites ? this._favourites : this._results;
    const error = showingFavourites ? this._libraryError : this._searchError;
    return html`
      <main class="shell">
        <header><h1>Recipes</h1></header>
        <div class="layout ${this._mobileDetail ? "mobile-detail" : ""}">
          <section class="browse" aria-label="Find recipes">
            <div class="switcher">
              <button aria-pressed=${!showingFavourites} @click=${() => { this._tab = "browse"; this._detailError = ""; }}>Browse</button>
              <button aria-pressed=${showingFavourites} @click=${() => { this._tab = "favourites"; this._detailError = ""; }}>Favourites</button>
            </div>
            ${!showingFavourites ? html`
              <form @submit=${this._search}>
                <input type="search" aria-label="Search recipes" placeholder="Search recipes" maxlength="160"
                  .value=${this._query} @input=${(event: Event) => (this._query = (event.target as HTMLInputElement).value)} />
                <button class="primary" ?disabled=${this._searching}>Search</button>
              </form>
            ` : nothing}
            ${error ? html`<p class="error" role="alert">${error}</p>` : nothing}
            ${this._detailError && !this._mobileDetail ? html`<p class="error" role="alert">${this._detailError}</p>` : nothing}
            ${this._searching && !showingFavourites ? html`<p class="muted" role="status">Finding recipes…</p>`
              : list.length ? html`
                ${!showingFavourites && this._showingImageBrowse ? html`<p class="muted">Recipes with images</p>` : nothing}
                <ul class="recipe-list">
                  ${list.map((recipe) => html`
                    <li><button class="recipe-tile ${this._recipe?.id === recipe.id ? "current" : ""}"
                      ?disabled=${this._opening === recipe.id}
                      @click=${() => this._selectRecipe(recipe.id)}>
                      ${this._renderThumbnail(recipe)}
                      <span class="tile-text">${recipe.name}
                        ${recipeMeta(recipe) ? html`<span class="meta">${recipeMeta(recipe)}</span>` : nothing}
                        ${recipe.photo.url && recipe.photo.illustration ? html`<span class="meta">AI illustration</span>` : nothing}
                      </span>
                      <span class="tile-arrow" aria-hidden="true">›</span>
                    </button></li>
                  `)}
                </ul>` : !error ? html`
                  <p class="muted">${showingFavourites ? "Save a recipe to find it here." : "No matching recipes."}</p>` : nothing}
          </section>
          ${this._recipe ? this._renderDetail(this._recipe)
            : html`<section class="detail empty"><p>Choose a recipe to see its ingredients.</p></section>`}
        </div>
      </main>
    `;
  }
}

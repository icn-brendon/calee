import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import "./recipe-method.js";
import { COMPLEXITY_LABELS } from "../store/recipes.js";
import type { Recipe } from "../store/recipes.js";
import type { HomeAssistant, PlannerEvent } from "../store/types.js";

type Dish = { recipe: Recipe; portions: number | null };
type CookingGuide = { mode: "cook" | "serve" | "prep"; dishes: Dish[]; from_meal?: string };

@customElement("calee-cooking-dialog")
export class CaleeCookingDialog extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) event?: PlannerEvent;

  @state() private _guide?: CookingGuide;
  @state() private _selected = 0;
  @state() private _error = "";
  private _request = 0;

  static styles = css`
    dialog {
      box-sizing: border-box;
      width: min(740px, calc(100% - 28px));
      max-height: 90dvh;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 16px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #17202a);
      padding: 0;
      box-shadow: 0 16px 56px rgba(0, 0, 0, .26);
    }
    dialog::backdrop { background: rgba(0, 0, 0, .55); }
    header {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      position: sticky; top: 0; z-index: 1; padding: 12px 16px;
      background: var(--card-background-color, white); border-bottom: 1px solid var(--divider-color, #ddd);
    }
    header h2 { margin: 0; font-size: 18px; overflow-wrap: anywhere; }
    .body { padding: 14px 16px 20px; }
    .dishes, .actions { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0; }
    button {
      box-sizing: border-box; min-height: 44px; cursor: pointer; font: inherit; font-weight: 600;
      border-radius: 9px; padding: 7px 10px; border: 1px solid var(--divider-color, #ddd);
      background: var(--card-background-color, white); color: var(--primary-text-color, #17202a);
    }
    button[aria-pressed="true"] {
      border-color: var(--primary-color, #087f6d);
      background: color-mix(in srgb, var(--primary-color, #087f6d) 12%, var(--card-background-color, white));
    }
    h3 { font-size: 18px; margin: 8px 0; }
    figure { margin: 12px 0; }
    figure img { display: block; width: 100%; max-height: 210px; object-fit: cover; border-radius: 10px; }
    .meta, .source { font-size: 13px; color: var(--secondary-text-color, #52616d); }
    .source { margin: 10px 0 0; }
    .error { color: var(--error-color, #ad333a); }
    a { color: var(--primary-color, #087f6d); }
    details { margin: 10px 0; }
    summary { cursor: pointer; min-height: 44px; align-content: center; font-weight: 650; }
  `;

  protected updated(changed: PropertyValues): void {
    if (!changed.has("event")) return;
    const dialog = this.renderRoot.querySelector("dialog");
    if (this.event) {
      if (dialog && !dialog.open) dialog.showModal();
      void this._load();
    } else {
      this._request++;
      if (dialog?.open) dialog.close();
    }
  }

  private async _load(): Promise<void> {
    const event = this.event;
    if (!event) return;
    this._guide = undefined;
    this._error = "";
    this._selected = 0;
    const request = ++this._request;
    try {
      const result = await this.hass.callWS<CookingGuide>({
        type: "calee/meal_plan/cooking_guide", event_id: event.id,
      });
      if (request === this._request) this._guide = result;
    } catch {
      if (request === this._request) this._error = "Could not load the cooking guide.";
    }
  }

  private _close(): void {
    this.renderRoot.querySelector("dialog")?.close();
  }

  private _onClose(): void {
    this._request++;
    this._guide = undefined;
    this._error = "";
    this.dispatchEvent(new CustomEvent("cooking-close", { bubbles: true, composed: true }));
  }

  private _edit(): void {
    this.dispatchEvent(new CustomEvent("cooking-edit", {
      detail: { event: this.event }, bubbles: true, composed: true,
    }));
  }

  private _sourceLinks(event: PlannerEvent): string[] {
    return [...new Set(event.note.match(/https:\/\/[^\s]+/g) ?? [])];
  }

  private _renderDish(dish: Dish, guide: CookingGuide) {
    const { recipe, portions } = dish;
    const { photo, attribution } = recipe;
    const method = html`<calee-recipe-method .recipe=${recipe} .portions=${portions ?? undefined} showIngredients></calee-recipe-method>`;
    return html`
      <h3>${recipe.name}</h3>
      <p class="meta">
        ${portions ? `${portions} planned portions` : recipe.servings ? `Serves ${recipe.servings}` : ""}
        ${recipe.complexity ? html` · ${COMPLEXITY_LABELS[recipe.complexity.level]} · ${recipe.complexity.reason}` : nothing}
      </p>
      ${photo.url ? html`<figure>
        <img src=${photo.url} alt=${recipe.name} referrerpolicy="no-referrer"
          @error=${(event: Event) => { (event.currentTarget as HTMLImageElement).closest("figure")?.setAttribute("hidden", ""); }} />
        <figcaption class="meta">${[photo.illustration ? "AI illustration" : "Source photo", photo.credit, photo.license].filter(Boolean).join(" · ")}</figcaption>
      </figure>` : nothing}
      ${guide.mode === "serve" ? html`
        <p>${guide.from_meal ? `Use the portions set aside from ${guide.from_meal}.` : "Use the portions set aside at the cook-up."}</p>
        <details><summary>Original recipe and ingredients</summary>${method}</details>
      ` : method}
      <p class="source">${attribution.credit}${attribution.translated ? " · Machine translated" : ""}</p>
      <p class="source">
        ${attribution.url ? html`<a href=${attribution.url} target="_blank" rel="noopener noreferrer">Original recipe</a> · ` : nothing}
        ${attribution.revision_url ? html`<a href=${attribution.revision_url} target="_blank" rel="noopener noreferrer">Revision</a> · ` : nothing}
        ${attribution.history_url ? html`<a href=${attribution.history_url} target="_blank" rel="noopener noreferrer">History</a> · ` : nothing}
        <a href=${attribution.license_url} target="_blank" rel="noopener noreferrer">${attribution.license}</a>
      </p>
      ${attribution.changes ? html`<p class="source">${attribution.changes}</p>` : nothing}
    `;
  }

  render() {
    const event = this.event;
    const guide = this._guide;
    const dish = guide?.dishes[this._selected];
    return html`
      <dialog aria-labelledby="cooking-title" @close=${this._onClose}>
        ${event ? html`
          <header>
            <h2 id="cooking-title">${event.title}</h2>
            <button @click=${this._close} aria-label="Close cooking guide">Close</button>
          </header>
          <div class="body">
            ${this._error ? html`
              <p class="error" role="alert">${this._error}</p>
              <button @click=${this._load}>Retry</button>
            ` : !guide ? html`<p role="status">Loading cooking guide…</p>` : nothing}
            ${guide && guide.dishes.length > 1 ? html`
              <div class="dishes" role="group" aria-label="Cook-up dishes">
                ${guide.dishes.map(({ recipe, portions }, index) => html`
                  <button aria-pressed=${index === this._selected} @click=${() => { this._selected = index; }}>
                    ${recipe.name}${portions ? ` · ${portions} portions` : ""}
                  </button>
                `)}
              </div>
            ` : nothing}
            ${dish && guide ? keyed(dish.recipe.id, this._renderDish(dish, guide)) : nothing}
            ${!dish && (guide || this._error) ? html`
              ${!this._error ? html`<p>No cooking method is linked to this event.</p>` : nothing}
              ${this._sourceLinks(event).map((url, index) => html`
                <p><a href=${url} target="_blank" rel="noopener noreferrer">Open original recipe ${index + 1}</a></p>
              `)}
            ` : nothing}
            <div class="actions"><button @click=${this._edit}>Edit calendar event</button></div>
          </div>
        ` : nothing}
      </dialog>
    `;
  }
}

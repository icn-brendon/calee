import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { COMPLEXITY_LABELS } from "../store/recipes.js";

export interface RecipePreferences {
  cuisine: string;
  goal: string;
  complexity: string;
}

const STORAGE_KEY = "calee-recipe-preferences";
const CUISINES = [
  { value: "", label: "Any cuisine" },
  { value: "asian", label: "Asian-inspired" },
  { value: "japanese", label: "Japanese" },
  { value: "italian", label: "Italian" },
  { value: "mexican", label: "Mexican" },
  { value: "mediterranean", label: "Mediterranean" },
];
const GOALS = [
  { value: "", label: "Any goal" },
  { value: "high_protein", label: "High protein" },
  { value: "quick", label: "30 minutes or less" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "budget", label: "Budget-friendly" },
];
const COMPLEXITY = [
  { value: "", label: "Any complexity" },
  ...Object.entries(COMPLEXITY_LABELS).map(([value, label]) => ({ value, label })),
];
const OPTIONS = { cuisine: CUISINES, goal: GOALS, complexity: COMPLEXITY };
const DEFAULT_PREFERENCES = { cuisine: "", goal: "", complexity: "" };

@customElement("calee-recipe-preferences")
export class CaleeRecipePreferences extends LitElement {
  @property({ attribute: false }) selection?: RecipePreferences;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) showCookingFilters = true;

  @state() private _preferences: RecipePreferences = DEFAULT_PREFERENCES;

  static styles = css`
    :host { display: block; }
    .preferences {
      display: grid;
      gap: 12px;
      padding: 14px 0 2px;
      border-top: 1px solid var(--recipe-border, var(--divider-color, #ddd));
      color: var(--recipe-ink, var(--primary-text-color, #24302c));
    }
    .header { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    h2 { margin: 0; font-size: 15px; }
    fieldset { min-width: 0; border: 0; padding: 0; margin: 0; }
    legend { margin-bottom: 5px; padding: 0; font-size: 12px; color: var(--recipe-muted, #5c6e64); }
    input:disabled + .chip { opacity: .6; cursor: default; }
    .choices { display: flex; flex-wrap: wrap; gap: 5px 7px; }
    label { position: relative; cursor: pointer; }
    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      pointer-events: none;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      box-sizing: border-box;
      min-height: 44px;
      padding: 3px 12px;
      border: 1px solid var(--recipe-border, var(--divider-color, #ddd));
      border-radius: 999px;
      font-size: 13px;
      font-weight: 550;
      line-height: 1.2;
    }
    input:checked + .chip {
      border-color: var(--recipe-accent, var(--primary-color, #087f6d));
      background: color-mix(in srgb, var(--recipe-accent, #087f6d) 12%, var(--recipe-paper, white));
      font-weight: 700;
    }
    input:focus-visible + .chip {
      outline: 2px solid var(--recipe-accent, var(--primary-color, #087f6d));
      outline-offset: 2px;
    }
    button {
      min-height: 44px;
      padding: 0 8px;
      border: 0;
      background: none;
      color: var(--recipe-accent, var(--primary-color, #087f6d));
      font: inherit;
      cursor: pointer;
    }
    @media (min-width: 820px) {
      .groups { display: flex; gap: 14px 28px; flex-wrap: wrap; }
    }
    @media (max-width: 819px) {
      fieldset + fieldset { margin-top: 10px; }
    }
  `;

  protected firstUpdated(): void {
    if (this.selection) {
      this._preferences = this.selection;
      this._notify();
      return;
    }
    try {
      const saved: Partial<RecipePreferences> = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") ?? {};
      this._preferences = {
        cuisine: CUISINES.some(({ value }) => value === saved.cuisine) ? saved.cuisine ?? "" : "",
        goal: GOALS.some(({ value }) => value === saved.goal) ? saved.goal ?? "" : "",
        complexity: COMPLEXITY.some(({ value }) => value === saved.complexity) ? saved.complexity ?? "" : "",
      };
    } catch {
      // Preferences still work when browser storage is unavailable.
    }
    this._notify();
  }

  private _notify(): void {
    this.dispatchEvent(new CustomEvent<RecipePreferences>("recipe-preferences-change", {
      detail: this._preferences, bubbles: true, composed: true,
    }));
  }

  private _update(preferences: RecipePreferences): void {
    this._preferences = preferences;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Keep the selection for the current component.
    }
    this._notify();
  }

  private _renderGroup(key: keyof RecipePreferences, title: string) {
    return html`
      <fieldset>
        <legend>${title}</legend>
        <div class="choices">
          ${OPTIONS[key].map(({ value, label }) => html`
            <label>
              <input type="radio" name=${key} value=${value} ?disabled=${this.disabled}
                .checked=${this._preferences[key] === value}
                @change=${() => this._update({ ...this._preferences, [key]: value })} />
              <span class="chip">${label}</span>
            </label>
          `)}
        </div>
      </fieldset>
    `;
  }

  render() {
    return html`
      <section class="preferences" aria-labelledby="recipe-preferences-heading">
        <div class="header">
          <h2 id="recipe-preferences-heading">Food preferences</h2>
          ${this._preferences.cuisine || this._preferences.goal || this._preferences.complexity
            ? html`<button ?disabled=${this.disabled} @click=${() => this._update(DEFAULT_PREFERENCES)}>Reset</button>` : nothing}
        </div>
        <div class="groups">
          ${this._renderGroup("cuisine", "Cuisine")}
          ${this.showCookingFilters ? html`
            ${this._renderGroup("goal", "Goal")}
            ${this._renderGroup("complexity", "Complexity")}
          ` : nothing}
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "calee-recipe-preferences": CaleeRecipePreferences;
  }
}

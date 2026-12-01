import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { measure } from "../store/recipes.js";
import type { Recipe } from "../store/recipes.js";

@customElement("calee-recipe-method")
export class CaleeRecipeMethod extends LitElement {
  @property({ attribute: false }) recipe?: Recipe;
  @property({ type: Number }) portions?: number;
  @property({ type: Boolean }) showIngredients = false;

  static styles = css`
    :host { display: block; }
    h3 { font-size: 16px; margin: 0 0 8px; }
    p { margin: 4px 0 10px; }
    ul, ol { padding-inline-start: 25px; margin: 8px 0 18px; }
    ul { list-style: none; padding-inline-start: 0; }
    .ingredient {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    .ingredient span:last-child { color: var(--secondary-text-color, #52616d); text-align: end; white-space: nowrap; }
    ol li { padding-inline-start: 5px; margin-bottom: 9px; overflow-wrap: anywhere; }
    ol li::marker { color: var(--primary-color, #087f6d); font-weight: 700; }
    .muted { font-size: 13px; color: var(--secondary-text-color, #52616d); }
    a { color: var(--primary-color, #087f6d); }
  `;

  render() {
    const recipe = this.recipe;
    if (!recipe) return nothing;

    const canScale = !!recipe.servings && !!this.portions;
    const scale = canScale ? this.portions! / recipe.servings! : 1;
    return html`
      ${this.showIngredients ? html`
        <h3>Ingredients</h3>
        ${this.portions && !canScale ? html`<p class="muted">Original amounts shown. The source does not specify a serving yield.</p>` : nothing}
        ${recipe.ingredients.length ? html`
          <ul>${recipe.ingredients.map(ingredient => html`<li class="ingredient">
            <span>${ingredient.name}</span><span>${measure(ingredient, scale)}</span>
          </li>`)}</ul>
        ` : html`<p class="muted">The source has no ingredient list.</p>`}
      ` : nothing}
      <h3>Method</h3>
      ${scale !== 1 ? html`<p class="muted">Ingredient amounts are scaled. Steps and timings are from the original recipe.</p>` : nothing}
      ${recipe.steps?.length ? html`
        <ol>${recipe.steps.map(step => html`<li>${step}</li>`)}</ol>
      ` : html`<p class="muted">No method is available in Calee.
        ${recipe.attribution.url ? html`<a href=${recipe.attribution.url} target="_blank" rel="noopener noreferrer">Open the original recipe</a>` : nothing}
      </p>`}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "calee-recipe-method": CaleeRecipeMethod;
  }
}

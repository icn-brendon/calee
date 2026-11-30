/**
 * <calee-shopping-page> -- Thin wrapper around <calee-shopping-view>.
 */

import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { PlannerTask, PlannerList, TaskPreset } from "../store/types.js";

@customElement("calee-shopping-page")
export class CaleeShoppingPage extends LitElement {
  @property({ attribute: false }) tasks: PlannerTask[] = [];
  @property({ attribute: false }) lists: PlannerList[] = [];
  @property({ attribute: false }) presets: TaskPreset[] = [];
  @property() currency = "$";
  @property({ type: Number }) budget = 0;
  @property() toastMessage = "";

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .page-header {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: space-between;
      padding: 8px 16px;
      height: 36px;
      min-height: 36px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
    }

    .recipes-button {
      background: none;
      border: 0;
      color: var(--primary-color, #007a65);
      font: inherit;
      font-weight: 600;
      min-height: 44px;
      cursor: pointer;
    }

    .page-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .content {
      flex: 1;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
    }
  `;

  async focusQuickAdd(): Promise<void> {
    await this.updateComplete;
    const view = this.shadowRoot?.querySelector("calee-shopping-view");
    await view?.updateComplete;
    view?.focusQuickAdd();
  }

  render() {
    const shoppingList = this.lists.find((l) => l.list_type === "shopping");
    const shoppingTasks = shoppingList
      ? this.tasks.filter((t) => t.list_id === shoppingList.id)
      : this.tasks.filter((t) => t.list_id === "shopping");

    const shoppingPresets = this.presets.filter((p) => {
      return shoppingList ? p.list_id === shoppingList.id : p.list_id === "shopping";
    });

    return html`
      <div class="page-header">
        <span class="page-title">Shopping</span>
        <button class="recipes-button" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
          detail: { view: "recipes" }, bubbles: true, composed: true,
        }))}>Recipes</button>
      </div>
      <div class="content">
        <calee-shopping-view
          .tasks=${shoppingTasks}
          .presets=${shoppingPresets}
          .listId=${shoppingList?.id ?? "shopping"}
          .currency=${this.currency}
          .budget=${this.budget}
          .toastMessage=${this.toastMessage}
          @toast-shown=${this._onToastShown}
        ></calee-shopping-view>
      </div>
    `;
  }

  private _onToastShown(): void {
    this.dispatchEvent(
      new CustomEvent("toast-shown", { bubbles: true, composed: true }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "calee-shopping-page": CaleeShoppingPage;
  }
}

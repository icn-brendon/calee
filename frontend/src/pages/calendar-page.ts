/**
 * <calee-calendar-page> -- Calendar page wrapper with internal sub-view switching.
 *
 * Keeps Day / Week / Month / Agenda inside one page surface while preserving
 * the existing child view interaction events.
 */

import { LitElement, html, css, nothing } from "lit";
import { iconMotionStyles } from "../styles/icon-motion.js";
import { customElement, property } from "lit/decorators.js";
import type {
  CalendarSubView,
  Conflict,
  PlannerCalendar,
  PlannerEvent,
  PlannerTask,
  ShiftTemplate,
} from "../store/types.js";

// Side-effect imports register the existing subviews.
import "../views/day-view.js";
import "../views/week-view.js";
import "../views/month-view.js";
import "../views/agenda-view.js";

/**
 * Format a Date as YYYY-MM-DD in local time. toISOString() is UTC, which
 * lands on the previous day for local midnight in any UTC+ zone and made
 * Today / Previous / Next drift by a day.
 */
function toDateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function todayISO(): string {
  return toDateKey(new Date());
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

function stepMonth(dateStr: string, delta: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setMonth(d.getMonth() + delta);
  return toDateKey(d);
}

function formatDateLabel(
  view: CalendarSubView,
  dateStr: string,
  weekStartsMonday = true,
  narrow = false,
): string {
  const d = new Date(`${dateStr}T00:00:00`);

  if (view === "week" && narrow) {
    // Narrow week shows three days centred on the selected date.
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
    const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const fmt: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
    return `${start.toLocaleDateString(undefined, fmt)} – ${end.toLocaleDateString(undefined, fmt)}`;
  }

  if (view === "day") {
    return d.toLocaleDateString(undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (view === "week") {
    const start = new Date(d);
    const dow = start.getDay();
    const diff = weekStartsMonday
      ? (dow === 0 ? -6 : 1 - dow)
      : -dow;
    start.setDate(start.getDate() + diff);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const startStr = start.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
    const endStr = end.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return `${startStr} - ${endStr}`;
  }

  return d.toLocaleDateString(undefined, { year: "numeric", month: "long" });
}

@customElement("calee-calendar-page")
export class CaleeCalendarPage extends LitElement {
  @property({ attribute: false }) events: PlannerEvent[] = [];
  @property({ attribute: false }) calendars: Map<string, PlannerCalendar> = new Map();
  @property({ attribute: false }) enabledCalendarIds: Set<string> = new Set();
  @property({ attribute: false }) templates: ShiftTemplate[] = [];
  @property({ attribute: false }) tasks: PlannerTask[] = [];
  @property({ attribute: false }) conflicts: Conflict[] = [];
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ type: Boolean, reflect: true }) weekStartsMonday = true;
  @property() currentSubview: CalendarSubView = "week";
  @property() currentDate: string = todayISO();

  static styles = [iconMotionStyles, css`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background: var(--primary-background-color, #fafafa);
    }

    .shell {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 10px 12px;
      min-height: 44px;
      background: var(--card-background-color, #fff);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .title {
      font-size: 15px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      letter-spacing: 0.15px;
      margin-right: 4px;
    }

    .meal-plan {
      min-height: 44px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      padding: 0 9px;
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      white-space: nowrap;
    }

    .segment {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 999px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      overflow-x: auto;
      max-width: 100%;
    }

    .seg-btn {
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      cursor: pointer;
      padding: 7px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
      white-space: nowrap;
      font-family: inherit;
      line-height: 1;
      transition: background 0.15s, color 0.15s, box-shadow 0.15s;
    }

    .seg-btn:hover {
      color: var(--primary-text-color, #212121);
      background: rgba(0, 0, 0, 0.03);
    }

    .seg-btn[active] {
      color: var(--primary-text-color, #212121);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .spacer {
      flex: 1;
      min-width: 12px;
    }

    .date-nav {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-left: auto;
      flex-shrink: 0;
    }

    .nav-btn {
      background: none;
      border: none;
      color: var(--secondary-text-color, #727272);
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 6px;
      font-size: 16px;
      line-height: 1;
      transition: background 0.15s, color 0.15s;
      min-width: 28px;
      min-height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: inherit;
    }

    .nav-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    .today-btn {
      background: transparent;
      border: 1px solid var(--divider-color, #e0e0e0);
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      padding: 3px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 500;
      transition: background 0.15s, border-color 0.15s;
      line-height: 1;
      font-family: inherit;
    }

    .today-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      border-color: var(--secondary-text-color, #727272);
    }

    .date-label {
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--primary-text-color, #212121);
    }

    .view-area {
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      display: flex;
    }

    .view-area > * {
      flex: 1;
      min-width: 0;
      min-height: 0;
    }

    /* Agenda has no scroller of its own; the other views do. */
    .view-area > calee-agenda-view {
      overflow-y: auto;
    }

    @media (max-width: 767px) {
      .toolbar {
        padding: 8px 10px;
      }

      .title, .spacer {
        display: none;
      }

      /* Second toolbar row: range on the left, stepper on the right. */
      .date-nav {
        flex: 1 1 100%;
        margin-left: 0;
      }

      .date-nav .date-label {
        order: -1;
        flex: 1;
        min-width: 0;
        font-size: 15px;
        font-weight: 600;
      }

      /* Finger-sized targets for the date stepper. */
      .nav-btn {
        min-width: 44px;
        min-height: 40px;
        font-size: 22px;
      }

      .today-btn {
        min-height: 36px;
        padding: 3px 14px;
        font-size: 13px;
      }
    }
  `];

  private get _selectedDate(): Date {
    return new Date(`${this.currentDate}T00:00:00`);
  }

  private _dispatchViewChange(): void {
    this.dispatchEvent(
      new CustomEvent("calendar-subview-change", {
        detail: {
          subView: this.currentSubview,
          date: this.currentDate,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _dispatchDateChange(): void {
    this.dispatchEvent(
      new CustomEvent("calendar-date-change", {
        detail: {
          date: this.currentDate,
          subView: this.currentSubview,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _setSubview(subView: CalendarSubView): void {
    if (this.currentSubview === subView) return;
    this.currentSubview = subView;
    this._dispatchViewChange();
  }

  private _setDate(date: string): void {
    if (this.currentDate === date) return;
    this.currentDate = date;
    this._dispatchDateChange();
  }

  /** Navigation step: 3 days for narrow week, 7 for desktop week. */
  private get _weekStep(): number {
    return this.narrow ? 3 : 7;
  }

  private _onPrev(): void {
    if (this.currentSubview === "agenda") return;
    const step = this.currentSubview === "day" ? 1 : this.currentSubview === "week" ? this._weekStep : 0;
    const nextDate = step > 0 ? addDays(this.currentDate, -step) : stepMonth(this.currentDate, -1);
    this._setDate(nextDate);
  }

  private _onNext(): void {
    if (this.currentSubview === "agenda") return;
    const step = this.currentSubview === "day" ? 1 : this.currentSubview === "week" ? this._weekStep : 0;
    const nextDate = step > 0 ? addDays(this.currentDate, step) : stepMonth(this.currentDate, 1);
    this._setDate(nextDate);
  }

  private async _onToday(): Promise<void> {
    if (this.currentSubview === "agenda") return;
    this._setDate(todayISO());
    if (this.currentSubview !== "week") return;
    // Today also means "now": bring the current time back into view, even
    // when the date itself did not change.
    await this.updateComplete;
    this.shadowRoot?.querySelector("calee-week-view")?.scrollToNow();
  }

  private _bridgeEvent(e: Event): void {
    e.stopPropagation();
    const custom = e as CustomEvent<unknown>;
    this.dispatchEvent(
      new CustomEvent(custom.type, {
        detail: custom.detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _renderToolbar() {
    const showDateNav = this.currentSubview !== "agenda";
    const dateLabel = this.currentSubview === "agenda"
      ? "Next 14 days"
      : formatDateLabel(this.currentSubview, this.currentDate, this.weekStartsMonday, this.narrow);

    return html`
      <div class="toolbar">
        <span class="title">Calendar</span>
        <div class="segment" role="tablist" aria-label="Calendar views">
          ${(["day", "week", "month", "agenda"] as CalendarSubView[]).map(
            (view) => html`
              <button
                class="seg-btn"
                role="tab"
                ?active=${this.currentSubview === view}
                aria-selected=${String(this.currentSubview === view)}
                @click=${() => this._setSubview(view)}
              >${view}</button>
            `,
          )}
        </div>
        <div class="spacer"></div>
        <button class="meal-plan" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
          detail: { view: "meal-plan" }, bubbles: true, composed: true,
        }))}>Meal plan</button>
        ${showDateNav
          ? html`
              <div class="date-nav">
                <button class="nav-btn" @click=${this._onPrev} aria-label="Previous">
                  <span data-motion-icon="back" aria-hidden="true">&lsaquo;</span>
                </button>
                <button class="today-btn" @click=${this._onToday}>Today</button>
                <button class="nav-btn" @click=${this._onNext} aria-label="Next">
                  <span data-motion-icon="forward" aria-hidden="true">&rsaquo;</span>
                </button>
                <span class="date-label">${dateLabel}</span>
              </div>
            `
          : html`<span class="date-label">${dateLabel}</span>`}
      </div>
    `;
  }

  private _renderSubview() {
    const selectedDate = this._selectedDate;

    switch (this.currentSubview) {
      case "month":
        return html`<calee-month-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          .templates=${this.templates}
          .tasks=${this.tasks}
          .conflicts=${this.conflicts}
          .weekStartsMonday=${this.weekStartsMonday}
          ?narrow=${this.narrow}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-month-view>`;

      case "week":
        return html`<calee-week-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          .templates=${this.templates}
          .tasks=${this.tasks}
          .weekStartsMonday=${this.weekStartsMonday}
          ?narrow=${this.narrow}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-week-view>`;

      case "day":
        return html`<calee-day-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-day-view>`;

      case "agenda":
        return html`<calee-agenda-view
          .events=${this.events}
          .calendars=${this.calendars}
          @event-select=${this._bridgeEvent}
        ></calee-agenda-view>`;

      default:
        return nothing;
    }
  }

  render() {
    return html`
      <div class="shell">
        ${this._renderToolbar()}
        <div class="view-area">
          ${this._renderSubview()}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "calee-calendar-page": CaleeCalendarPage;
  }
}

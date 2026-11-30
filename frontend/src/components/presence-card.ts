import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { presencePeople } from "../helpers/people.js";
import type { HassEntity } from "../store/types.js";

@customElement("calee-presence-card")
export class CaleePresenceCard extends LitElement {
  @property({ attribute: false }) states: Record<string, HassEntity> = {};

  @property({ attribute: false }) hiddenPeople: string[] = [];

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }

    .card {
      padding: 16px;
      border: 1px solid var(--divider-color, #dce6e3);
      border-radius: 18px;
      background: color-mix(in srgb, var(--success-color, #28a785) 6%, var(--card-background-color, white));
    }

    h2 { margin: 0 0 10px; font-size: 15px; line-height: 1.2; }

    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(155px, 100%), 1fr));
      padding: 0;
      margin: 0;
      gap: 8px;
      list-style: none;
    }

    li {
      display: flex;
      align-items: center;
      min-width: 0;
      gap: 10px;
      padding: 9px;
      border-radius: 12px;
      background: var(--card-background-color, white);
    }

    .avatar {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      border-radius: 50%;
      background: color-mix(in srgb, var(--primary-color, #177f73) 13%, var(--card-background-color, #fff));
      color: var(--primary-text-color, #182924);
      font-size: 13px;
      font-weight: 700;
    }

    .name { font-size: 13px; font-weight: 650; overflow-wrap: anywhere; }
    .state { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--secondary-text-color, #58645e); }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
    .home .dot { background: var(--success-color, #17835f); box-shadow: 0 0 7px color-mix(in srgb, var(--success-color, #17835f) 55%, transparent); }
    @media (prefers-reduced-motion: no-preference) {
      .home .dot { animation: presence-arrive 480ms ease-out; }
      @keyframes presence-arrive {
        45% {
          scale: 1.45;
          box-shadow: 0 0 12px var(--success-color, #17835f);
        }
      }
    }
    .unknown .dot { background: var(--warning-color, #c9841a); }
    .empty { margin: 0; font-size: 13px; color: var(--secondary-text-color, #58645e); }
  `;

  render() {
    const available = presencePeople(this.states);
    const people = available.filter(({ id }) => !this.hiddenPeople.includes(id));

    return html`
      <section class="card" aria-labelledby="presence-title">
        <h2 id="presence-title">Who’s home?</h2>
        ${people.length ? html`
          <ul>
            ${people.map(({ name, state }) => {
              const unavailable = !state || state === "unknown" || state === "unavailable";
              const status = state === "home" ? "home" : unavailable ? "unknown" : "away";
              return html`
              <li class=${status}>
                <span class="avatar" aria-hidden="true">${name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase()}</span>
                <div>
                  <div class="name">${name}</div>
                  <div class="state"><span class="dot" aria-hidden="true"></span>
                    ${status === "home" ? "Home" : status === "away" ? "Away" : "Status unavailable"}
                  </div>
                </div>
              </li>
              `;
            })}
          </ul>
        ` : html`<p class="empty">${available.length ? "No people selected. Choose who to show in Calee Settings." : "Add people with device trackers in Home Assistant to see who’s home."}</p>`}
      </section>
    `;
  }
}

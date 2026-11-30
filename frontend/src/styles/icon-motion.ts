import { css } from "lit";

/** Icon feedback shared by Calee's shadow roots. Motion follows user input or state. */
export const iconMotionStyles = css`
  :where([data-motion-icon]) {
    display: inline-block;
    transform-origin: center;
  }

  @media (prefers-reduced-motion: no-preference) {
    :where(svg, ha-icon, [data-motion-icon]) {
      --icon-energy: 5px;
      --icon-glow: var(--primary-color, #03a9f4);
      transform-origin: center;
      transition:
        translate 200ms cubic-bezier(.2, .75, .3, 1.3),
        rotate 210ms cubic-bezier(.2, .75, .3, 1.3),
        scale 180ms cubic-bezier(.2, .75, .3, 1.3),
        filter 180ms ease-out;
    }

    :where([data-motion-icon="cart"], [data-motion-icon="saved"]) {
      --icon-x: 2px;
      --icon-angle: -9deg;
      --icon-glow: var(--success-color, #1cb98e);
    }

    [data-motion-icon="calendar"] {
      --icon-angle: 10deg;
      --icon-glow: #9276f1;
    }

    [data-motion-icon="plus"] {
      --icon-angle: 18deg;
    }

    [data-motion-icon="turn"] {
      --icon-angle: 28deg;
    }

    [data-motion-icon="back"] { --icon-x: -2px; }
    [data-motion-icon="forward"] { --icon-x: 2px; }
    [data-motion-icon="check"] { --icon-glow: var(--success-color, #1cb98e); }

    :where(button, summary, [role="button"], [data-motion-trigger]):focus-visible :where(svg, ha-icon, [data-motion-icon]) {
      translate: var(--icon-x, 0px) -2px;
      rotate: var(--icon-angle, 0deg);
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    @media (hover: hover) {
      :where(button:not(:disabled), summary, [role="button"], [data-motion-trigger]):hover :where(svg, ha-icon, [data-motion-icon]) {
        translate: var(--icon-x, 0px) -2px;
        rotate: var(--icon-angle, -4deg);
        filter: drop-shadow(0 0 4px var(--icon-glow));
      }
    }

    :where(button:not(:disabled), summary, [role="button"], [data-motion-trigger]):active :where(svg, ha-icon, [data-motion-icon]) {
      scale: .86;
      translate: 0;
      filter: drop-shadow(0 0 5px var(--icon-glow));
    }

    button[aria-expanded="true"] > [data-motion-icon="plus"] {
      rotate: 45deg;
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    .swiping :where(.swipe-action-complete, .swipe-action-delete) > [data-motion-icon] {
      scale: 1.1;
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    button[active] > [data-motion-icon],
    [data-motion-enter] {
      animation: calee-icon-arrive 360ms cubic-bezier(.2, .65, .3, 1) both;
    }

    [data-motion-icon="saved"] {
      animation: calee-icon-roll 410ms cubic-bezier(.2, .65, .3, 1) both;
    }

    :where(.checked, [aria-pressed="true"]) > [data-motion-icon="check"],
    [data-motion-icon="check"][data-motion-enter] {
      animation: calee-icon-arrive 340ms cubic-bezier(.2, .65, .3, 1) both;
    }

    :where(.checked, [aria-pressed="true"]) > [data-motion-icon="check"] [pathLength],
    button:active > [data-motion-icon="check"] [pathLength],
    [data-motion-icon="check"][data-motion-enter] [pathLength] {
      stroke-dasharray: 1;
      animation: calee-tick-draw 230ms ease-out both;
    }

    [data-motion-backdrop] {
      animation: calee-backdrop-arrive 160ms ease-out both;
    }

    [data-motion-surface] {
      animation: calee-surface-arrive 210ms cubic-bezier(.2, .65, .3, 1) both;
    }

    @keyframes calee-icon-arrive {
      0% { scale: .82; }
      50% {
        scale: 1.14;
        translate: var(--icon-x, 0px) -3px;
        rotate: var(--icon-angle, -4deg);
        filter: drop-shadow(0 0 var(--icon-energy) var(--icon-glow))
          drop-shadow(0 0 8px color-mix(in srgb, var(--icon-glow) 45%, transparent));
      }
    }

    @keyframes calee-icon-roll {
      0% { scale: .85; }
      48% {
        translate: 6px -2px;
        rotate: -12deg;
        scale: 1.1;
        filter: drop-shadow(0 0 6px var(--icon-glow))
          drop-shadow(0 0 10px color-mix(in srgb, var(--icon-glow) 45%, transparent));
      }
      75% { translate: -1px 0; rotate: 3deg; }
    }

    @keyframes calee-tick-draw {
      from { stroke-dashoffset: 1; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes calee-backdrop-arrive {
      from { opacity: 0; }
    }

    @keyframes calee-surface-arrive {
      from { opacity: 0; translate: 0 6px; }
      to { opacity: 1; translate: 0; }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :is(svg, ha-icon, [data-motion-icon], [data-motion-surface], [data-motion-backdrop]) {
      animation: none !important;
      transition: none !important;
    }
  }
`;

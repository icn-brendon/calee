/**
 * Mobile Calendar > Week regression, run against the real panel path:
 * a disposable Home Assistant serving planner_panel.js as a sidebar panel.
 *
 * Input fidelity (see playwright.config.mjs):
 *   chromium-iphone  real touch-scroll gestures through the compositor (CDP)
 *   webkit-iphone    WebKit layout; scrolling by wheel events, taps by touch
 * Neither is an iPhone WKWebView. Device validation is still required.
 */
import { test, expect } from "@playwright/test";
import fs from "node:fs";

const state = JSON.parse(fs.readFileSync("/tmp/calee-e2e-state.json", "utf8"));
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const [ty, tm, td] = state.today.split("-").map(Number);
const dayLabel = (offset) => {
  const d = new Date(ty, tm - 1, td + offset);
  return `${DOW[d.getDay()]} ${d.getDate()}`;
};

const SCROLLER = "calee-week-view .time-grid-scroll";

/** Drag a finger by (dx, dy). dy < 0 moves the finger up (content scrolls down). */
async function swipe(page, browserName, x, y, dy, dx = 0) {
  if (browserName === "chromium") {
    // Raw touch points: the browser does its own hit-testing, touch-action
    // filtering and scroll chaining, as it would for a finger.
    const cdp = await page.context().newCDPSession(page);
    const point = (i, n) => [{ x: Math.round(x + (dx * i) / n), y: Math.round(y + (dy * i) / n) }];
    const steps = 12;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(0, steps) });
    for (let i = 1; i <= steps; i++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(i, steps) });
      await page.waitForTimeout(16);
    }
    await page.waitForTimeout(120); // rest before lifting: no fling
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await cdp.detach();
  } else {
    // Playwright WebKit cannot synthesise touch pans; wheel is the closest input.
    await page.mouse.move(x, y);
    await page.mouse.wheel(-dx, -dy);
  }
  await settle(page);
}

const scrollTop = (page) => page.locator(SCROLLER).evaluate((el) => el.scrollTop);

/** Wait until the timeline stops moving (wheel scrolling is animated). */
async function settle(page) {
  let last = -1;
  for (let i = 0; i < 20; i++) {
    await page.waitForTimeout(120);
    const now = await scrollTop(page);
    if (now === last) return;
    last = now;
  }
}


async function visibleOffset(page) {
  const labels = (await page.locator("calee-week-view .day-header").allTextContents()).map((t) =>
    t.trim().replace(/^(\w{3}\s+\d+).*$/s, "$1").replace(/\s+/g, " "),
  );
  for (let o = -15; o <= 15; o++) {
    if (labels.every((l, i) => l === dayLabel(o + i))) return { offset: o, labels };
  }
  return { offset: null, labels };
}

async function openWeek(page) {
  await page.addInitScript((tokens) => {
    localStorage.setItem("hassTokens", JSON.stringify(tokens));
  }, state.hassTokens);
  await page.clock.setFixedTime(new Date(state.fixedNow));
  await page.goto("/calee#/calendar");
  await page.locator(SCROLLER).waitFor({ state: "attached", timeout: 30_000 });
  await page.locator("calee-week-view .timed-event").first().waitFor({ state: "attached", timeout: 15_000 });
  // The HA splash screen can still intercept inputs after the panel has rendered.
  await page.locator("#ha-launch-screen").waitFor({ state: "detached", timeout: 15_000 });
  await page.waitForTimeout(400); // initial scroll-to-now runs in rAF
}

test.beforeEach(async ({ page }) => {
  await openWeek(page);
});

test("iPhone navigation remains visible below a native top inset", async ({ page }) => {
  await page.addInitScript((tokens) => localStorage.setItem("hassTokens", JSON.stringify(tokens)), state.hassTokens);
  await page.goto("/calee#/home");
  const panel = page.locator("calee-panel");
  await expect(panel).toBeVisible();
  await expect(page.locator("#ha-launch-screen")).toHaveCount(0, { timeout: 30_000 });
  await panel.evaluate(element => {
    element.style.marginTop = "62px";
    window.dispatchEvent(new Event("resize"));
  });
  const nav = page.locator("calee-bottom-nav");
  for (const title of ["Home", "Calendar", "Add", "Tasks", "Shop"]) {
    const tab = nav.getByRole("button", { name: title, exact: true });
    await expect(tab).toBeVisible();
    await expect.poll(() => tab.evaluate(element => {
      const viewport = window.visualViewport;
      const bottom = viewport ? viewport.height + viewport.offsetTop : window.innerHeight;
      return element.getBoundingClientRect().bottom <= bottom;
    })).toBe(true);
  }
});

test("panel is bounded by the HA host and the page itself does not scroll", async ({ page }) => {
  const info = await page.locator("calee-panel").evaluate((panel) => {
    const chain = [];
    let el = panel;
    while (el && el.nodeType === 1) {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      chain.push(
        `${el.localName}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.split(" ").join(".") : ""}` +
          ` display=${cs.display} pos=${cs.position} h=${Math.round(r.height)} top=${Math.round(r.top)} overflowY=${cs.overflowY}`,
      );
      el = el.assignedSlot ?? el.parentElement ?? el.getRootNode().host;
    }
    const se = document.scrollingElement;
    const r = panel.getBoundingClientRect();
    return {
      chain,
      innerHeight: window.innerHeight,
      panelTop: r.top,
      panelBottom: r.bottom,
      docScrollHeight: se.scrollHeight,
      docClientHeight: se.clientHeight,
    };
  });
  console.log(`\n[host] viewport ${page.viewportSize().width}x${info.innerHeight}\n  ` + info.chain.join("\n  "));
  expect(info.panelBottom, "panel must end inside the viewport").toBeLessThanOrEqual(info.innerHeight + 1);
  expect(info.docScrollHeight, "document must not be scrollable").toBeLessThanOrEqual(info.docClientHeight + 1);
});

test("timeline is the single vertical scroll region and a touch drag scrolls it", async ({ page, browserName }) => {
  const scroller = page.locator(SCROLLER);
  const m = await scroller.evaluate((el) => ({ sh: el.scrollHeight, ch: el.clientHeight }));
  const box = await scroller.boundingBox();
  const vp = page.viewportSize();
  console.log(`[scroll] time-grid-scroll box=${JSON.stringify(box)} scrollHeight=${m.sh} clientHeight=${m.ch}`);
  expect(box.y + box.height, "timeline must end inside the viewport").toBeLessThanOrEqual(vp.height + 1);
  expect(m.ch, "timeline needs a usable visible height").toBeGreaterThan(250);
  expect(m.sh, "timeline must overflow its box").toBeGreaterThan(m.ch + 200);

  const regions = await page.locator("calee-calendar-page").evaluate((root) => {
    const out = [];
    const walk = (node) => {
      for (const el of node.querySelectorAll("*")) {
        const cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          out.push(`${el.localName}.${el.className}`);
        }
        if (el.shadowRoot) walk(el.shadowRoot);
      }
    };
    walk(root.shadowRoot);
    return out;
  });
  expect(regions, "exactly one vertically scrollable element").toEqual(["div.time-grid-scroll"]);

  const x = box.x + box.width * 0.6;
  const y = box.y + box.height * 0.6;

  const t0 = await scrollTop(page);
  await swipe(page, browserName, x, y, -220);
  const t1 = await scrollTop(page);
  expect(t1 - t0, "finger up scrolls the timeline down").toBeGreaterThan(150);

  await swipe(page, browserName, x, y, 220);
  const t2 = await scrollTop(page);
  expect(t1 - t2, "finger down scrolls the timeline up").toBeGreaterThan(150);

  // A drag that starts on an event chip must still scroll.
  const chip = page.locator("calee-week-view .timed-event", { hasText: "Standup E2E" }).first();
  await chip.scrollIntoViewIfNeeded();
  const cb = await chip.boundingBox();
  const t3 = await scrollTop(page);
  await swipe(page, browserName, cb.x + cb.width / 2, cb.y + cb.height / 2, -120);
  expect((await scrollTop(page)) - t3, "drag starting on an event scrolls").toBeGreaterThan(60);

  expect(await page.evaluate(() => window.scrollY), "page did not scroll instead").toBe(0);
});

test("narrow layout is a readable three-day grid with all-day events pinned", async ({ page, browserName }) => {
  const vp = page.viewportSize();
  const cols = page.locator("calee-week-view .day-column");
  await expect(cols).toHaveCount(3);
  for (const b of await cols.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))) {
    expect(b.width, "day column wide enough to read").toBeGreaterThanOrEqual(100);
    expect(b.right, "day column inside the viewport").toBeLessThanOrEqual(vp.width + 0.5);
  }
  const pan = await page.locator("calee-week-view .week-pan").evaluate((el) => ({ sw: el.scrollWidth, cw: el.clientWidth }));
  expect(pan.sw, "no horizontal overflow on narrow").toBeLessThanOrEqual(pan.cw + 1);
  await expect(page.locator("calee-week-view .day-header.today")).toBeVisible();

  test.skip(!state.allDay, "all-day seed unavailable");
  const chip = page.locator("calee-week-view .all-day-chip", { hasText: "Allday E2E" });
  await expect(chip).toBeVisible();
  const before = await chip.boundingBox();
  const sb = await page.locator(SCROLLER).boundingBox();
  await swipe(page, browserName, sb.x + sb.width * 0.6, sb.y + sb.height * 0.6, -200);
  const after = await chip.boundingBox();
  expect(after.y, "all-day row stays pinned while the timeline scrolls").toBeCloseTo(before.y, 0);
  expect(after.y).toBeGreaterThanOrEqual(0);
});

test("crowded all-day schedules leave room to scroll and open events", async ({ page }) => {
  const next = page.locator('calee-calendar-page [aria-label="Next"]');
  for (let count = 0; count < 3; count++) await next.tap();

  const week = page.locator("calee-week-view");
  const allDay = week.getByRole("button", { name: "View all-day events" });
  await expect(allDay).toBeVisible();
  const height = await page.locator(SCROLLER).evaluate((el) => el.clientHeight);
  expect(height, "all-day events leave room for the timeline").toBeGreaterThan(250);

  await allDay.tap();
  await expect.poll(() => scrollTop(page)).toBeLessThan(5);
  await week.getByText("Busy all-day 01", { exact: true }).tap();
  await expect(page.locator("calee-event-dialog[open] #evt-title")).toHaveValue("Busy all-day 01");
});

test("tapping an event opens it", async ({ page }) => {
  const chip = page.locator("calee-week-view .timed-event", { hasText: "Standup E2E" }).first();
  await chip.scrollIntoViewIfNeeded();
  await chip.tap();
  const dialog = page.locator("calee-event-dialog[open]");
  await expect(dialog.locator(".dialog-title")).toHaveText("Edit Event");
  await expect(dialog.locator("#evt-title")).toHaveValue("Standup E2E");
});

test("date navigation: opens on today, steps by the visible span, Today returns", async ({ page, browserName }) => {
  const todayHeader = page.locator("calee-week-view .day-header.today");
  const label = page.locator("calee-calendar-page .date-label");

  // Opens on today (clock is 08:10 local in a UTC+ zone).
  const first = await visibleOffset(page);
  console.log(`[nav] initial headers=${JSON.stringify(first.labels)} offset=${first.offset} label="${await label.textContent()}"`);
  expect(first.offset, "initial headers are consecutive days around today").not.toBeNull();
  await expect(todayHeader).toBeVisible();
  await expect(todayHeader, "today is the selected day on open").toHaveClass(/selected/);

  // The label names the days actually shown.
  const text = (await label.textContent()).trim();
  const firstDay = new Date(ty, tm - 1, td + first.offset).getDate();
  const lastDay = new Date(ty, tm - 1, td + first.offset + 2).getDate();
  expect(text, "date label names the first visible day").toMatch(new RegExp(`\\b${firstDay}\\b`));
  expect(text, "date label names the last visible day").toMatch(new RegExp(`\\b${lastDay}\\b`));
  const lb = await label.boundingBox();
  const fits = await label.evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
  expect(lb.x + lb.width, "date label inside the viewport").toBeLessThanOrEqual(page.viewportSize().width);
  expect(fits, "date label is not truncated").toBe(true);

  // Next / Previous move by exactly the three visible days.
  await page.locator('calee-calendar-page [aria-label="Next"]').tap();
  await expect.poll(async () => (await visibleOffset(page)).offset, { message: "Next = +3 days" }).toBe(first.offset + 3);
  await expect(page.locator("calee-week-view .timed-event", { hasText: "In4Days E2E" })).toBeAttached();
  await page.locator('calee-calendar-page [aria-label="Previous"]').tap();
  await expect.poll(async () => (await visibleOffset(page)).offset, { message: "Previous = -3 days" }).toBe(first.offset);

  // Today: from another range, and after scrolling away, comes back to now.
  await page.locator('calee-calendar-page [aria-label="Next"]').tap();
  await page.locator('calee-calendar-page [aria-label="Next"]').tap();
  const sb = await page.locator(SCROLLER).boundingBox();
  await swipe(page, browserName, sb.x + sb.width * 0.6, sb.y + sb.height * 0.3, 400);
  await swipe(page, browserName, sb.x + sb.width * 0.6, sb.y + sb.height * 0.3, 400);
  await page.locator("calee-calendar-page .today-btn").tap();
  await expect.poll(async () => (await visibleOffset(page)).offset, { message: "Today returns to the opening range" }).toBe(first.offset);
  await expect(todayHeader).toHaveClass(/selected/);
  await expect
    .poll(
      () =>
        page.locator(SCROLLER).evaluate((el) => {
          const line = el.querySelector(".now-line");
          if (!line) return "no now-line";
          const s = el.getBoundingClientRect();
          const l = line.getBoundingClientRect();
          return l.top >= s.top && l.bottom <= s.bottom ? "visible" : `hidden (scrollTop=${el.scrollTop})`;
        }),
      { message: "Today brings the current-time line into view" },
    )
    .toBe("visible");
});

test("narrow -> wide -> narrow keeps a working layout", async ({ page, browserName }) => {
  const narrow = page.viewportSize();
  const cols = page.locator("calee-week-view .day-column");
  await expect(cols).toHaveCount(3);

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(cols).toHaveCount(7);
  await expect(page.locator("calee-week-view")).not.toHaveAttribute("narrow", /.*/);
  const wide = await page.locator(SCROLLER).boundingBox();
  expect(wide.y + wide.height, "wide timeline bounded").toBeLessThanOrEqual(801);
  const w0 = await scrollTop(page);
  await swipe(page, browserName, wide.x + wide.width / 2, wide.y + wide.height / 2, -200);
  expect((await scrollTop(page)) - w0, "wide timeline scrolls").toBeGreaterThan(120);
  const widths = await cols.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  expect(Math.min(...widths), "seven readable columns").toBeGreaterThan(90);

  await page.setViewportSize(narrow);
  await expect(cols).toHaveCount(3);
  const nb = await page.locator(SCROLLER).boundingBox();
  expect(nb.y + nb.height, "narrow timeline bounded after resize").toBeLessThanOrEqual(narrow.height + 1);
  const n0 = await scrollTop(page);
  await swipe(page, browserName, nb.x + nb.width * 0.6, nb.y + nb.height * 0.6, -200);
  expect((await scrollTop(page)) - n0, "narrow timeline scrolls after resize").toBeGreaterThan(120);
});

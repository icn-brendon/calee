/**
 * Prepares the disposable Home Assistant instance: onboards it, adds the
 * Calee config entry, seeds events, and stores auth tokens for the specs.
 * An already-onboarded instance (re-running against the same container) is
 * logged into instead.
 */
import fs from "node:fs";

const HA = process.env.HA_URL ?? "http://ha:8123";
const CLIENT_ID = `${HA}/`;
const REDIRECT = `${HA}/?auth_callback=1`;
const CREDS = { username: "e2e", password: "e2e-password" };
export const STATE_FILE = "/tmp/calee-e2e-state.json";

const pad = (n) => String(n).padStart(2, "0");
const localKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

async function waitForHA() {
  const deadline = Date.now() + 180_000;
  for (;;) {
    try {
      const r = await fetch(`${HA}/api/onboarding`);
      if (r.ok) return r.json();
    } catch { /* not up yet */ }
    if (Date.now() > deadline) throw new Error("Home Assistant did not start");
    await new Promise((r) => setTimeout(r, 1500));
  }
}

async function post(path, { token, body, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    payload = new URLSearchParams(form).toString();
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const r = await fetch(`${HA}${path}`, { method: "POST", headers, body: payload });
  const text = await r.text();
  if (!r.ok) throw new Error(`${path} -> ${r.status} ${text}`);
  try { return JSON.parse(text); } catch { return text; }
}

function wsClient(token) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`${HA.replace(/^http/, "ws")}/api/websocket`);
    let id = 0;
    const pending = new Map();
    ws.onerror = (e) => reject(new Error(`websocket error ${e.message ?? ""}`));
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "auth_required") {
        ws.send(JSON.stringify({ type: "auth", access_token: token }));
      } else if (msg.type === "auth_ok") {
        resolve({
          call: (m) => new Promise((res, rej) => {
            id += 1;
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, ...m }));
          }),
          close: () => ws.close(),
        });
      } else if (msg.type === "result") {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.success) p?.res(msg.result);
        else p?.rej(new Error(JSON.stringify(msg.error)));
      }
    };
  });
}

/** Finish onboarding, add Calee, seed events. Returns whether an all-day event was stored. */
async function provision(token, today) {
  await post("/api/onboarding/core_config", { token, body: {} });
  await post("/api/onboarding/analytics", { token, body: {} });
  await post("/api/onboarding/integration", { token, body: { client_id: CLIENT_ID, redirect_uri: REDIRECT } });

  const flow = await post("/api/config/config_entries/flow", { token, body: { handler: "calee" } });
  const done = await post(`/api/config/config_entries/flow/${flow.flow_id}`, {
    token,
    body: { storage_backend: "json" },
  });
  if (done.type !== "create_entry") throw new Error(`config flow: ${JSON.stringify(done)}`);

  const ws = await wsClient(token);
  await ws.call({ type: "config/core/update", time_zone: "Australia/Adelaide" });

  let calendars = [];
  for (let i = 0; i < 40 && calendars.length === 0; i++) {
    try { calendars = await ws.call({ type: "calee/calendars" }); } catch { /* still loading */ }
    if (calendars.length === 0) await new Promise((r) => setTimeout(r, 500));
  }
  if (calendars.length === 0) throw new Error("Calee exposed no calendars");
  const calId = calendars[0].id;

  const at = (dayOffset, h, m = 0) =>
    new Date(today.getFullYear(), today.getMonth(), today.getDate() + dayOffset, h, m).toISOString();
  const timed = [
    ["Standup E2E", at(0, 9), at(0, 10)],
    ["Shift E2E", at(0, 13), at(0, 17)],
    ["Late E2E", at(0, 21), at(0, 22, 30)],
    ["Tomorrow E2E", at(1, 8), at(1, 9)],
    ["Yesterday E2E", at(-1, 15), at(-1, 16)],
    ["In4Days E2E", at(4, 9), at(4, 11)],
  ];
  for (const [title, start, end] of timed) {
    await ws.call({ type: "calee/create_event", calendar_id: calId, title, start, end });
  }

  // All-day events can only be created through the HA calendar entity.
  try {
    const states = await (await fetch(`${HA}/api/states`, { headers: { Authorization: `Bearer ${token}` } })).json();
    const entity = states.find((s) => s.entity_id.startsWith("calendar."));
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    await post("/api/services/calendar/create_event", {
      token,
      body: { entity_id: entity.entity_id, summary: "Allday E2E", start_date: localKey(today), end_date: localKey(end) },
    });
  } catch (err) {
    console.warn("[setup] could not seed all-day event:", err.message);
  }

  const busyStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 8);
  const busyEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 9);
  for (let index = 1; index <= 24; index++) {
    await ws.call({
      type: "calee/create_event",
      calendar_id: calId,
      title: `Busy all-day ${String(index).padStart(2, "0")}`,
      start: localKey(busyStart),
      end: localKey(busyEnd),
    });
  }

  const seeded = await ws.call({ type: "calee/events" });
  ws.close();
  console.log(
    "[setup] seeded:",
    seeded.map((e) => `${e.title}${e.all_day ? " (all-day)" : ""} ${e.start}`).join(" | "),
  );
  // The calendar entity stores all-day events with date-only start/end.
  return seeded.some((e) => e.title === "Allday E2E" && (e.all_day || /^\d{4}-\d{2}-\d{2}$/.test(e.start)));
}

export default async function globalSetup() {
  const steps = await waitForHA();
  const fresh = !steps.find((s) => s.step === "user")?.done;

  let code;
  if (fresh) {
    ({ auth_code: code } = await post("/api/onboarding/users", {
      body: { client_id: CLIENT_ID, name: "E2E", language: "en", ...CREDS },
    }));
  } else {
    const flow = await post("/auth/login_flow", {
      body: { client_id: CLIENT_ID, handler: ["homeassistant", null], redirect_uri: REDIRECT },
    });
    ({ result: code } = await post(`/auth/login_flow/${flow.flow_id}`, { body: { client_id: CLIENT_ID, ...CREDS } }));
  }
  const tokens = await post("/auth/token", {
    form: { client_id: CLIENT_ID, grant_type: "authorization_code", code },
  });

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const allDay = fresh ? await provision(tokens.access_token, today) : true;

  // The browser clock is pinned to 08:10 local on today's date. In a UTC+
  // zone that is still "yesterday" in UTC, which makes date maths done via
  // toISOString() observable.
  const fixedNow = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 10).getTime();
  fs.writeFileSync(
    STATE_FILE,
    JSON.stringify({
      today: localKey(today),
      fixedNow,
      allDay,
      hassTokens: {
        access_token: tokens.access_token,
        token_type: tokens.token_type,
        expires_in: tokens.expires_in,
        refresh_token: tokens.refresh_token,
        hassUrl: HA,
        clientId: CLIENT_ID,
        expires: fixedNow + tokens.expires_in * 1000,
      },
    }),
  );
}

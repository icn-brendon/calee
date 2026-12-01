import { defineConfig, devices } from "@playwright/test";

// Both projects are DESKTOP engines with iPhone metrics. Neither is an
// iPhone WKWebView: chromium gives real compositor touch-scroll gestures
// (via CDP), webkit gives WebKit layout plus wheel scrolling and taps.
const iphone = {
  ...devices["iPhone 14"],
  viewport: { width: 402, height: 874 },
  screen: { width: 402, height: 874 },
};

export default defineConfig({
  testDir: ".",
  testMatch: /.*\.spec\.mjs$/,
  globalSetup: "./global-setup.mjs",
  workers: 1,
  fullyParallel: false,
  timeout: 60_000,
  reporter: [["list"]],
  outputDir: "/e2e/test-results",
  use: {
    baseURL: process.env.HA_URL ?? "http://ha:8123",
    timezoneId: "Australia/Adelaide",
    locale: "en-AU",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium-iphone", use: { ...iphone, browserName: "chromium" } },
    // isMobile off: Playwright's mobile WebKit rejects wheel input.
    // One retry: headless WebKit occasionally drops a synthetic wheel event
    // (seen on the plain control scroller too). A real scroll lock fails twice.
    { name: "webkit-iphone", retries: 1, use: { ...iphone, browserName: "webkit", isMobile: false } },
  ],
});

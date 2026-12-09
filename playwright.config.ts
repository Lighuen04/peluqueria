import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";
const desktop = { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } };
const mobile = {
  ...devices["iPhone 13"],
  browserName: "chromium" as const,
  viewport: { width: 390, height: 844 },
};
const visualSpec = "**/visual.spec.ts";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  updateSnapshots: "none",
  snapshotPathTemplate: "{testDir}/__snapshots__/{platform}/{projectName}/{arg}{ext}",
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      threshold: 0.05,
      maxDiffPixels: 0,
    },
  },
  retries: 0,
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "off",
  },
  projects: [
    {
      name: "desktop",
      testIgnore: visualSpec,
      use: desktop,
    },
    {
      name: "móvil",
      testIgnore: visualSpec,
      use: mobile,
    },
    {
      name: "visual-escritorio",
      testMatch: visualSpec,
      use: { ...desktop, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: "reduce" },
    },
    {
      name: "visual-movil",
      testMatch: visualSpec,
      use: { ...mobile, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: "reduce" },
    },
  ],
  webServer: {
    command: "pnpm run build && pnpm run preview --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL,
    env: { FIGMA_PUBLIC_URL: "" },
    reuseExistingServer: false,
    timeout: 60_000,
  },
});

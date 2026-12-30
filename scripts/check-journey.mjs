import times from "../data/narration.json" with { type: "json" };
import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { tour } from "../data/host.ts";
import { chapters } from "../data/journey.ts";
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3210";
const dir = "output/qa";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  baseURL,
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir, size: { width: 1120, height: 700 } },
});
const p = await context.newPage();
const errors = [],
  timing = {};
p.on("pageerror", (e) => errors.push(e.message));
p.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const button = (name) => p.getByRole("button", { name, exact: true });
const shot = async (name) => {
  await p.waitForTimeout(1400);
  await p.screenshot({ path: dir + "/" + name + ".jpg", quality: 92 });
};
async function audit(page) {
  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  for (const v of report.violations)
    if (["serious", "critical"].includes(v.impact))
      errors.push([v.id, v.nodes.map((n) => n.target)]);
}
try {
  p.setDefaultTimeout(45000);
  await p.goto("/");
  await p.locator("canvas[data-track]").waitFor();
  await shot("desktop");
  timing.desktop = await p.evaluate(() =>
    performance.getEntriesByType("paint").map((e) => [e.name, e.startTime]),
  );
  await audit(p);
  await expect(p.locator("h1")).toContainText("Mrityunjay");
  await p.mouse.wheel(0, 900);
  await expect(p.locator("h1")).toHaveText(tour[0][0]);
  await shot("childhood");
  await p.goto("/projects");
  await button("Platforms").click();
  await expect(p.locator("#work article")).toHaveCount(2);
  await button("All").click();
  await expect(p.locator("#work article")).toHaveCount(4);
  await p.goto("/journey#home");
  await p.locator(".ready .visual canvas").waitFor();
  await button("World overview").click();
  await shot("overview");
  await p.locator(".pin").nth(2).click();
  await expect(p.locator("h1")).toHaveText("Nano EPL winners");
  await p.locator(".ready .visual canvas").waitFor();
  await shot("university");
  await button("Campus highlights").click();
  await expect(p.locator("main section")).toContainText("Erasmus+");
  await button("TEDx stage").click();
  await expect(p.locator("main section")).toContainText("Lead Curator");
  await button("World overview").click();
  await p.waitForTimeout(1400);
  await p.locator(".pin").nth(4).click();
  await shot("factory");
  await button("Listen to MJ").click();
  await expect(p.locator("audio")).toHaveJSProperty("paused", false);
  await p.locator("audio").evaluate((a, t) => {
    a.currentTime = t;
  }, times[5][2] + 0.2);
  await expect(p.locator("nav[aria-label='Chapter highlights']")).toContainText(
    "SAP repairs",
  );
  await button("Manual").click();
  await expect(p.locator("main section")).toContainText(
    "You picked the manual",
  );
  await button("Repair log").click();
  await expect(p.locator("main section")).toContainText(
    "straight to the repair log",
  );
  await button("Pause MJ").click();
  await button("Resume MJ").click();
  await expect(
    p.getByText("My Volkswagen role", { exact: false }),
  ).toBeVisible();
  await button("Next chapter").click();
  await shot("library");
  await button("Next chapter").click();
  await button("Studio stories").click();
  await button("Recognition").click();
  await button("A letter home").click();
  await shot("recognition");
  await p.keyboard.press("Escape");
  await p.goBack();
  await expect(p.locator("h1")).toHaveText("Digital Library");
  await p.goForward();
  await expect(p.locator("h1")).toHaveText("Behind the mic");
  for (let j = 7; j < chapters.length; j++) {
    await button("Next chapter").click();
    await expect(p.locator("h1")).toHaveText(tour[j][0]);
    await shot(chapters[j].id);
  }
  await button("Replay journey").click();
  await button("Start the journey").click();
  await button("Kick the ball").click();
  await expect(p.getByRole("status")).toContainText("moving object");
  await p.goto("/");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator("canvas[data-track]").waitFor();
  await shot("mobile");
  await p.getByText("Start the journey").click();
  await expect(p.locator("audio")).toHaveJSProperty("paused", true);
  await p.locator(".ready .visual canvas").waitFor();
  await button("World overview").click();
  await p.locator(".pin").nth(4).click();
  await shot("mobile-factory");
  await p.setViewportSize({ width: 844, height: 390 });
  await shot("landscape");
  await button("Rendering quality").click();
  await button("Reading").click();
  await expect(p.locator(".visual canvas")).toHaveCount(0);
  await p.close();
  await context.close();
  await p.video().saveAs(dir + "/walkthrough.webm");
  const fallback = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const f = await fallback.newPage();
  const cdp = await fallback.newCDPSession(f);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 100,
    downloadThroughput: 200000,
    uploadThroughput: 100000,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await f.goto("/");
  await f.locator("h1").waitFor();
  await f.getByLabel("Auto-advance with narration").check();
  await f.getByRole("button", { name: "Start the journey" }).click();
  await f.waitForFunction(
    () => document.querySelector("audio")?.currentTime > 0,
  );
  await f.locator("audio").evaluate((audio) => {
    audio.currentTime = audio.duration - 0.2;
  });
  await expect(f.locator("h1")).toHaveText(tour[1][0], { timeout: 15000 });
  await f.getByRole("button", { name: "Pause MJ" }).click();
  await f.getByRole("button", { name: "Next chapter" }).click();
  await expect(f.locator("h1")).toHaveText(tour[2][0]);
  await expect(f.locator("audio")).toHaveJSProperty("paused", true);
  timing.mobile = await f.evaluate(() =>
    performance.getEntriesByType("paint").map((e) => [e.name, e.startTime]),
  );
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await f.goto("/journey#research");
  await expect(f.locator(".visual canvas")).toHaveCount(0);
  await expect(f.locator("h1")).toHaveText("Three independent studies");
  await audit(f);
  await f.emulateMedia({ reducedMotion: "no-preference" });
  await f.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await f.goto("/journey#momentum");
  await f.locator(".plain").waitFor();
  await expect(f.locator("h1")).toHaveText(
    tour[chapters.findIndex((c) => c.id === "momentum")][0],
  );
  await expect(
    f.locator('a[href="/experience#momentum"]').first(),
  ).toBeVisible();
  await fallback.close();
} finally {
  await browser.close();
  console.log({ errors, timing });
  await writeFile(
    dir + "/journey.json",
    JSON.stringify({ errors, timing }, null, 2),
  );
}
expect(errors).toEqual([]);

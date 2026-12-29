import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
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
  await p.locator('canvas[style*="opacity: 1"]').waitFor();
  await shot("desktop");
  timing.desktop = await p.evaluate(() =>
    performance.getEntriesByType("paint").map((e) => [e.name, e.startTime]),
  );
  await audit(p);
  await p.mouse.wheel(0, 640);
  await expect(p.locator("[data-stop]").nth(1)).not.toHaveAttribute(
    "inert",
    "",
  );
  await p.mouse.wheel(0, 1100);
  await expect(p.locator("[data-stop]").nth(2)).not.toHaveAttribute(
    "inert",
    "",
  );
  await p.locator("#work").scrollIntoViewIfNeeded();
  await expect(p.locator("#work")).toBeInViewport();
  await button("Platforms").click();
  await expect(p.locator("#work article")).toHaveCount(2);
  await button("All").click();
  await expect(p.locator("#work article")).toHaveCount(4);
  await p.goto("/journey#home");
  await p.locator(".ready canvas").waitFor();
  await button("World overview").click();
  await shot("overview");
  await p.locator(".pin").nth(2).click();
  await expect(p.locator("h1")).toHaveText("Finding my voice");
  await p.locator(".ready canvas").waitFor();
  await shot("university");
  await button("Campus highlights").click();
  await expect(p.locator(".chapter")).toContainText("Erasmus+");
  await button("TEDx stage").click();
  await expect(p.locator(".chapter")).toContainText("Lead Curator");
  await button("World overview").click();
  await p.waitForTimeout(1400);
  await p.locator(".pin").nth(4).click();
  await shot("factory");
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
  await expect(p.locator("h1")).toHaveText("AI Shots & Tech Bytes");
  for (let j = 7; j < chapters.length; j++) {
    await button("Next chapter").click();
    await expect(p.locator("h1")).toHaveText(chapters[j].title);
    await shot(chapters[j].id);
  }
  await button("Replay journey").click();
  await button("Kick the ball").click();
  await expect(p.getByRole("status")).toContainText("moving object");
  await p.goto("/");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator("canvas").first().waitFor();
  await shot("mobile");
  await p.getByText("Explore my journey").click();
  await p.locator(".ready canvas").waitFor();
  await button("World overview").click();
  await p.locator(".pin").nth(4).click();
  await shot("mobile-factory");
  await p.setViewportSize({ width: 844, height: 390 });
  await shot("landscape");
  await button("Rendering quality").click();
  await button("Reading").click();
  await expect(p.locator("canvas")).toHaveCount(0);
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
  await f.locator("#work").waitFor();
  timing.mobile = await f.evaluate(() =>
    performance.getEntriesByType("paint").map((e) => [e.name, e.startTime]),
  );
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await f.goto("/journey#research");
  await expect(f.locator("canvas")).toHaveCount(0);
  await expect(f.locator("h1")).toHaveText("Questions I keep asking");
  await audit(f);
  await f.emulateMedia({ reducedMotion: "no-preference" });
  await f.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await f.goto("/journey#momentum");
  await f.locator(".plain").waitFor();
  await expect(f.locator("h1")).toHaveText("Behind the assistant");
  await expect(f.locator('a[href="/experience#momentum"]')).toBeVisible();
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

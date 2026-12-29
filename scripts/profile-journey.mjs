import { chromium, expect } from "@playwright/test";
import { writeFile, mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3210";
const records = [];
await mkdir("output/qa", { recursive: true });
try {
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height },
    });
    await page.addInitScript(() => {
      const original = WebGL2RenderingContext.prototype.clear;
      window.paintTimes = [];
      WebGL2RenderingContext.prototype.clear = function (mask) {
        if (this.getParameter(this.FRAMEBUFFER_BINDING) === null)
          window.paintTimes.push(performance.now());
        return original.call(this, mask);
      };
    });
    await page.goto("/journey#home");
    await page.locator(".ready canvas").waitFor();
    await page.waitForTimeout(2000);
    const result = await page.evaluate(async () => {
      const gl = document.querySelector("canvas").getContext("webgl2");
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = info
        ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
        : "undisclosed";
      window.paintTimes = [];
      await new Promise((resolve) => setTimeout(resolve, 5000));
      const frames = window.paintTimes;
      return {
        gpu,
        frameCount: frames.length,
        fps:
          Math.round(
            ((1000 * (frames.length - 1)) / (frames.at(-1) - frames[0])) * 10,
          ) / 10,
        paint: performance
          .getEntriesByType("paint")
          .map((e) => [e.name, e.startTime]),
      };
    });
    records.push({ width, height, ...result });
    console.log(width, result.fps, result.gpu);
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.wheel(0, height);
    await expect(page.locator("h1")).toHaveText("Leading Kanishka House", {
      timeout: 12000,
    });
    await page.mouse.wheel(0, -height);
    await expect(page.locator("h1")).toHaveText("The beginning", {
      timeout: 12000,
    });
    await page.evaluate(() =>
      document
        .querySelector("canvas")
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context")
        .loseContext(),
    );
    await page.locator(".plain").waitFor();
    await page.getByRole("button", { name: "Next chapter" }).click();
    await expect(page.locator("h1")).toHaveText("Leading Kanishka House");
    await page.close();
  }
} finally {
  await writeFile(
    "output/qa/performance.json",
    JSON.stringify(records, null, 2),
  );
  await browser.close();
}

import { chromium } from "@playwright/test";
import sharp from "sharp";
import { chapters } from "../data/journey.ts";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({
  viewport: { width: 1360, height: 860 },
  baseURL: process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3210",
});
try {
  await p.goto("/journey#home");
  await p.locator(".ready canvas").waitFor();
  await p.addStyleTag({
    content:
      ".sky,.top,.narrative,.dock,.zoom,.visual:before{display:none!important}html,body,.theatre{background:transparent!important}",
  });
  for (let i = 0; i < chapters.length; i++) {
    if (i)
      await p.evaluate((id) => {
        history.pushState(null, "", "#" + id);
        dispatchEvent(new PopStateEvent("popstate"));
      }, chapters[i].id);
    await p.waitForTimeout(2100);
    const png = await p.screenshot({
      omitBackground: true,
      clip: { x: 600, y: 56, width: 742, height: 754 },
    });
    await sharp(png)
      .webp({ quality: 87 })
      .toFile("public/images/scene-" + i + ".webp");
    console.log(i);
  }
  await p.goto("/");
  await p.locator('canvas[style*="opacity: 1"]').waitFor();
  await p.waitForTimeout(2200);
  await p.screenshot({ path: "public/images/journey.jpg", quality: 90 });
} finally {
  await browser.close();
}

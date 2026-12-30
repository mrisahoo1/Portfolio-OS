import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3210";
const dir = "output/qa";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  baseURL,
  viewport: { width: 1366, height: 880 },
});
const page = await context.newPage();
const problems = [],
  reports = [];
page.on("pageerror", (e) => problems.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) problems.push([r.url(), r.status()]);
});
const clean = (s) => s.replace(/\s+/g, "");
try {
  for (const slug of [
    "productivity-learning",
    "humanoid-perception",
    "quick-commerce",
    "fruitlocal",
  ]) {
    const data = JSON.parse(
      await readFile("data/readers/" + slug + ".json", "utf8"),
    );
    const source = (slug === "fruitlocal" ? "/projects/" : "/research/") + slug;
    await page.goto(source);
    const pdf = await page.getByText("View original PDF").getAttribute("href");
    const response = await context.request.get(pdf);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect(
      (await response.body()).equals(await readFile("public" + pdf)),
    ).toBeTruthy();
    await page.getByRole("link", { name: "View Case Study" }).click();
    await expect(page).toHaveURL(baseURL + "/read/" + slug);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("article section")).toHaveCount(data.length);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    const sheets = await page
      .locator("[data-sheet]")
      .evaluateAll((list) => list.map((s) => s.textContent));
    for (const [i, blocks] of data.entries()) {
      const sourceText = blocks
        .flatMap((b) =>
          b.rows ? b.rows.flat() : (b.runs || b.caption).map((r) => r.text),
        )
        .join("");
      expect(
        clean(sheets[i]).includes(clean(sourceText)),
        slug + " page " + (i + 1),
      ).toBe(true);
    }
    const links = data
      .flat()
      .flatMap((b) => b.runs || b.caption || [])
      .filter((r) => r.href)
      .map((r) => r.href);
    expect(
      await page
        .locator('article a[href^="https://"]')
        .evaluateAll((as) => as.map((a) => a.getAttribute("href"))),
    ).toEqual(links);
    expect(await page.locator("article figure img").count()).toBe(
      data.flat().filter((b) => b.file).length,
    );
    for (const [width, height] of [
      [1366, 880],
      [390, 844],
      [320, 640],
      [844, 390],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => scrollTo(0, 0));
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 1) problems.push([slug, width, overflow]);
      if (width === 390 || width === 1366) {
        await page.screenshot({
          path: dir + "/reader-" + slug + "-" + width + ".jpg",
          quality: 89,
        });
        const report = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        for (const v of report.violations)
          if (["serious", "critical"].includes(v.impact))
            problems.push([
              slug,
              width,
              v.id,
              v.nodes[0].target,
              v.nodes[0].failureSummary,
            ]);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Toggle larger text" }).click();
    await page.getByRole("button", { name: "Toggle dark paper" }).click();
    if (data.length > 1) {
      await page.getByRole("button", { name: /Contents/ }).click();
      await page.locator("#toc a").last().click();
      await expect(page).toHaveURL(
        baseURL + "/read/" + slug + "#page-" + data.length,
      );
      await expect(page.locator("[data-sheet]").last()).toBeInViewport();
    }
    await page.setViewportSize({ width: 1366, height: 880 });
    reports.push({ slug, pages: data.length, links: links.length });
    console.log("Verified", slug);
  }
} finally {
  await browser.close();
  await writeFile(
    dir + "/readers.json",
    JSON.stringify({ reports, problems }, null, 2),
  );
}
expect(problems).toEqual([]);

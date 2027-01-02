// Run against a local production build. Set PORTFOLIO_TEST_URL to override the port.
import { chapters } from "../data/journey.ts";
import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, readdir, writeFile } from "node:fs/promises";

const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3210";
const pages = [
  "/nano-epl",
  "/about",
  "/projects",
  "/research",
  "/experience",
  "/contact",
  "/cv",
  "/projects/fruitlocal",
  "/projects/rag-battle-arena",
  "/projects/job-search-engine",
  "/projects/rupeelens",
  "/research/productivity-learning",
  "/research/humanoid-perception",
  "/research/quick-commerce",
  ...(await readdir("data/readers"))
    .filter((file) => file.endsWith(".json"))
    .map((file) => "/read/" + file.slice(0, -5)),
];
const output = "output/qa";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  baseURL,
  reducedMotion: "reduce",
  viewport: { width: 1366, height: 850 },
});
const page = await context.newPage();
page.setDefaultTimeout(5000);
page.setDefaultNavigationTimeout(60000);
const issues = [];
const linked = new Set();
const ids = new Map();
const checked = [];
const issue = (name, detail) => {
  issues.push({ name, detail });
  console.error(name, JSON.stringify(detail).slice(0, 450));
};
page.on("pageerror", (error) => issue(page.url(), error.message));
page.on("response", (response) => {
  if (response.status() >= 400 && response.url().startsWith(baseURL))
    issue("HTTP " + response.status(), response.url());
});

const button = (name) => page.getByRole("button", { name, exact: true });
const slider = (name) => page.getByRole("slider", { name });
const result = () => page.locator("main [role=status]").first();
const demos = {
  "/about": async () => {
    const courses = page.locator("#education details");
    await expect(courses).toHaveCount(5);
    await courses.first().locator("summary").click();
    await expect(page.getByText(/MAT 101/)).toBeVisible();
    await expect(page.locator("#perfect-price")).toContainText("Flipkart");
  },
  "/nano-epl": async () => {
    const photos = page.locator("figure img");
    await expect(photos).toHaveCount(4);
    for (const label of ["Wristband", "Sensors", "App", "Certificate"]) {
      await button(label).click();
      await expect(
        page.locator('figure img[aria-hidden="false"]'),
      ).toHaveAttribute("alt", new RegExp(label, "i"));
    }
  },
  "/cv": async () => {
    const nav = page.getByRole("navigation", { name: "CV sections" });
    const skills = nav.getByText("Skills");
    await skills.click();
    await expect(page.locator("#expertise")).toBeInViewport();
    await expect(skills).toHaveAttribute("aria-current", "location");
  },
  "/projects": async () => {
    const portal = page.locator("#bbps-alumni-portal");
    await expect(portal).toContainText("BBPS Alumni Portal");
    await expect(
      portal.getByText("View code", { exact: false }),
    ).toHaveAttribute("href", "https://github.com/mrisahoo1/alumni-portal");
    await expect(portal.locator("img")).toHaveJSProperty("naturalWidth", 1440);
    await button("Try demo for FruitLocal").click();
    await button("A requests 4").click();
    await expect(result()).toContainText("1 available");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await button("Repair log").click();
    await expect(page.locator("#maintenance-copilot")).toContainText(
      "loose cable",
    );
    await button("Manual").click();
    await expect(page.locator("#maintenance-copilot")).toContainText(
      "position signal",
    );
    await button("Release notes").click();
    await expect(
      page.locator("#digital-library tr[data-match=true]"),
    ).toContainText("Operations");
    await button("Design review").click();
    await expect(
      page.locator("#digital-library tr[data-match=true]"),
    ).toContainText("Engineering");
  },
  "/research": async () => {
    await button("Methods").click();
    await expect(page.getByText(/I grouped the test/)).toBeVisible();
    await button("Limitations").click();
    await expect(page.getByText(/I haven’t run robot/)).toBeVisible();
  },
  "/projects/fruitlocal": async () => {
    await expect(result()).toContainText("5 available");
    for (const [label, n] of [
      ["A requests 4", 1],
      ["B requests 2", 1],
      ["Expire A’s hold", 5],
      ["B retries for 2", 3],
      ["Reset", 5],
    ]) {
      await button(label).click();
      await expect(result()).toContainText(n + " available");
    }
    await slider(/Shopper A/).press("Home");
    await button("A requests 1").click();
    await expect(result()).toContainText("4 available");
  },
  "/projects/rag-battle-arena": async () => {
    await page
      .getByRole("textbox", { name: "Query" })
      .fill("vector similarity");
    const first = page.locator("main details").first();
    await expect(first).toContainText("P1");
    await first.locator("summary").click();
    await expect(first.locator("p")).toBeVisible();
    await button("grounded answer evidence").click();
    await expect(page.locator("main details").first()).toContainText("P4");
  },
  "/projects/job-search-engine": async () => {
    await button("Keep separate").click();
    await button("PyTorch").click();
    await expect(page.getByRole("progressbar").first()).toHaveAccessibleName(
      "PK81 profile match",
    );
    await button("Merge").click();
    await expect(page.getByRole("progressbar")).toHaveCount(1);
    await button("Preview outreach template").click();
    await expect(
      page.getByText(/I work with Python and PyTorch/),
    ).toBeVisible();
  },
  "/projects/rupeelens": async () => {
    await button("Import statement again").click();
    await expect(result()).toContainText("5 duplicate rows");
    await expect(result()).toContainText("₹440 spent");
    await page.getByRole("checkbox", { name: /Count U05/ }).uncheck();
    await expect(result()).toContainText("₹360 spent");
  },
  "/research/productivity-learning": async () => {
    for (const [name, fragment] of [
      ["Dialogues", "2,861"],
      ["Unique questions", "394"],
      ["Shared questions", "80.7%"],
      ["Test only", "241"],
    ]) {
      await button(name).click();
      await expect(page.locator("main [aria-live]").first()).toContainText(
        fragment,
      );
    }
  },
  "/research/humanoid-perception": async () => {
    await slider("Camera angle").press("End");
    await expect(page.getByText(/Two mugs flank/)).toBeVisible();
    await slider("Cost of a mistake").press("Home");
    await expect(page.locator("output")).toContainText("accepting 100");
  },
  "/research/quick-commerce": async () => {
    await expect(page.locator("output")).toContainText("5.8%");
    await slider("Market growth").press("End");
    await expect(page.locator("output")).toContainText("+89.01%");
  },
  "/experience": async () => {
    const timeline = page.getByRole("navigation", { name: "Career timeline" });
    await expect(timeline.getByRole("button")).toHaveText([
      /Mercer Mettl/,
      /Volkswagen/,
      /Latent Bridge/,
      /SnapWork/,
      /Momentum/,
    ]);
    await expect(timeline.getByRole("button").first()).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator("#library")).toContainText("80%");
    await expect(page.locator("#latent")).toContainText("15%");
    await page.getByRole("button", { name: /SnapWork/ }).click();
    await expect(page.getByText("Planning a budget")).toBeVisible();
    for (const id of [
      "momentum",
      "snapwork",
      "latent",
      "volkswagen",
      "mettl",
    ]) {
      await expect(page.locator("#" + id + " .workScene")).toHaveAttribute(
        "href",
        "/journey#" + id,
      );
    }
    await expect(page.locator("#library")).toContainText("OCR");
    await button("Recognition").click();
    await button("A letter home").click();
    await expect(page.locator(".letter")).toBeVisible();
  },
};

async function checkLayout(path, width, height) {
  await page.setViewportSize({ width, height });
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
  });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  if (overflow > 1) issue(path, { width, overflow });
  if (width === 390 || width === 1366) {
    if (path.startsWith("/projects/"))
      await page.locator("main .demo").screenshot({
        path: output + "/" + path.split("/").pop() + "-" + width + ".png",
        animations: "disabled",
      });
    const report = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const { id, impact, nodes } of report.violations) {
      if (["serious", "critical"].includes(impact))
        issue(path, {
          width,
          id,
          impact,
          nodes: nodes.map((n) => ({
            target: n.target,
            reason: n.failureSummary,
          })),
        });
    }
  }
}

try {
  for (const path of pages) {
    try {
      await page.setViewportSize({ width: 1366, height: 850 });
      await page.goto(path);
      await expect(page.locator("main h1")).toHaveCount(1);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      const links = await page
        .locator("a[href]")
        .evaluateAll((anchors) =>
          anchors
            .filter((a) => a.origin === location.origin)
            .map((a) => a.pathname + a.hash),
        );
      links.forEach((link) => linked.add(link));
      ids.set(
        path,
        await page
          .locator("[id]")
          .evaluateAll((nodes) => nodes.map((el) => el.id)),
      );
      if (path.startsWith("/read/")) {
        const pdf = await page
          .getByText("View original PDF")
          .getAttribute("href");
        await expect(page.getByText("Download PDF")).toHaveAttribute(
          "href",
          pdf,
        );
        const original = await context.request.get(pdf);
        expect((await original.body()).subarray(0, 5).toString()).toBe("%PDF-");
        // Each sheet mirrors one original page. PDF fragments use page
        // numbers, not element IDs in an HTML document.
        const count = await page.locator("[data-sheet]").count();
        ids.set(
          pdf,
          Array.from({ length: count }, (_, i) => "page=" + (i + 1)),
        );
        for (const name of ["Toggle larger text", "Toggle dark paper"]) {
          const control = page.getByRole("button", { name });
          await control.click();
          await expect(control).toHaveAttribute("aria-pressed", "true");
        }
        await page.setViewportSize({ width: 390, height: 844 });
        const contents = page.getByRole("button", { name: /Contents/ });
        if (count > 1) {
          await contents.click();
          await page.locator("#toc a").last().click();
          await expect(contents).toHaveAttribute("aria-expanded", "false");
          await expect(page.locator("[data-sheet]").last()).toBeInViewport();
          await page.getByText("Back to top").click();
          await expect(page.locator("[data-sheet]").first()).toBeInViewport();
        }
      }
      if (path === "/about") {
        await page.setViewportSize({ width: 844, height: 320 });
        const toggle = button("Toggle navigation");
        await toggle.click();
        await expect(page.locator("#navigation a").first()).toBeFocused();
        await page.locator("#navigation a").last().focus();
        await expect(page.locator("#navigation a").last()).toBeInViewport();
        await page.keyboard.press("Escape");
        await expect(toggle).toBeFocused();
        await expect(toggle).toHaveAttribute("aria-expanded", "false");
      }
      if (demos[path]) await demos[path]();
      for (const [width, height] of [
        [1366, 850],
        [844, 390],
        [390, 844],
        [320, 720],
      ])
        await checkLayout(path, width, height);
      checked.push(path);
      console.log("Checked", path);
    } catch (error) {
      issue(path, error.message);
    }
  }
  for (const link of linked) {
    const [path, fragment] = link.split("#");
    if (
      (path === "/journey" || path === "/") &&
      (fragment === "intro" || chapters.some((ch) => ch.id === fragment))
    )
      continue;
    if (!ids.has(path)) {
      const response = await context.request.get(path);
      if (!response.ok()) issue(link, response.status());
      if (!fragment) continue;
      const markup = await response.text();
      ids.set(
        path,
        [...markup.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
      );
    }
    if (fragment && !ids.get(path).includes(decodeURIComponent(fragment)))
      issue(link, "missing anchor");
  }
} finally {
  await browser.close();
  await writeFile(
    output + "/secondary-pages.json",
    JSON.stringify({ checked, links: [...linked], issues }, null, 2),
  );
  console.log(
    checked.length,
    "pages,",
    linked.size,
    "internal links,",
    issues.length,
    "issues",
  );
}
if (issues.length) process.exitCode = 1;

/* eslint-disable @typescript-eslint/no-require-imports -- Standalone Node test can use an externally installed Playwright module. */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const os = require("node:os");
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://localhost:3001";
(async () => {
  const b = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const p = await b.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto(baseURL);
    await p.waitForTimeout(800);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
    assert.equal(await p.locator("#demo-lab article").count(), 5);
    assert.equal(await p.locator("#stack article").count(), 8);
    assert.equal(await p.getByText("Field Notes", { exact: true }).count(), 0);
    for (const title of [
      "Job Search Engine",
      "BBPS Alumni Portal",
      "RAG Battle Arena",
    ]) {
      await p
        .getByRole("button", { name: "Preview " + title, exact: true })
        .click();
      assert.equal(await p.locator("#home h2").innerText(), title);
    }
    if (width === 1440) {
      const cta = await p
        .locator("#home")
        .getByRole("link", { name: "Explore my work" })
        .boundingBox();
      assert(cta.y + cta.height < 900, "hero CTA below fold");
      await p.screenshot({ path: path.join(os.tmpdir(), "refined-hero.png") });
      await p
        .locator("#demo-lab")
        .screenshot({ path: path.join(os.tmpdir(), "refined-demos.png") });
      await p
        .locator("#leadership")
        .screenshot({ path: path.join(os.tmpdir(), "refined-leadership.png") });
      const boxes = await p
        .locator("#demo-lab article")
        .evaluateAll((es) =>
          es.map((e) => ({
            y: e.getBoundingClientRect().y,
            h: e.getBoundingClientRect().height,
          })),
        );
      assert.equal(boxes[0].h, boxes[1].h);
      assert.equal(boxes[1].h, boxes[2].h);
      await p.locator('header a[href="#work"]').click();
      await p.waitForTimeout(1000);
      assert.equal(
        await p.locator('header a[href="#work"]').getAttribute("aria-current"),
        "location",
      );
    }
    if (width < 1280) {
      await p.getByRole("button", { name: "Open navigation menu" }).click();
      await p
        .getByRole("dialog")
        .getByRole("link", { name: "Demos", exact: true })
        .click();
      await p.waitForTimeout(700);
      assert.equal(await p.getByRole("dialog").count(), 0);
      assert.equal(new URL(p.url()).hash, "#demo-lab");
    }
    if (width === 390) {
      await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await p.waitForTimeout(400);
      await p.screenshot({
        path: path.join(os.tmpdir(), "refined-mobile.png"),
      });
    }
    await p.getByRole("button", { name: "Open guided portfolio tour" }).click();
    const d = p.getByRole("dialog");
    assert(
      await d.getByRole("button", { name: "Back", exact: true }).isDisabled(),
    );
    for (let step = 0; step < 3; step++) {
      await d.getByRole("button", { name: "Next", exact: true }).click();
      const next = await d
        .getByRole("button", {
          name: step === 2 ? "Keep exploring" : "Next",
          exact: true,
        })
        .boundingBox();
      assert(next.y + next.height <= 900, "tour control offscreen");
    }
    await d.getByRole("button", { name: "Back", exact: true }).click();
    assert.equal(
      await d.getByRole("region").getAttribute("aria-label"),
      "Results",
    );
    await p.keyboard.press("Escape");
    assert.equal(await p.getByRole("dialog").count(), 0);
    console.log("Layout, navigation, preview and tour passed:", width);
  }
  await p.setViewportSize({ width: 390, height: 720 });
  await p.goto(baseURL);
  await p
    .locator("header")
    .getByRole("button", { name: "Ask", exact: true })
    .click();
  const dialog = p.getByRole("dialog");
  const input = dialog.getByRole("textbox", {
    name: "Ask a portfolio question",
  });
  for (let i = 0; i < 5; i++) {
    await input.fill("What is his experience with RAG?");
    await dialog.getByRole("button", { name: "Send question" }).click();
    await dialog
      .getByRole("button", { name: "Send question" })
      .waitFor({ state: "visible" });
    await p.waitForFunction(
      () =>
        !document.querySelector(
          '[role="dialog"] button[aria-label="Send question"]',
        ).disabled,
    );
  }
  const box = await input.boundingBox();
  assert(box.y > 0 && box.y + box.height < 720, "chat input clipped");
  const scroll = await dialog
    .locator('[aria-live="polite"]')
    .evaluate((e) => ({
      height: e.clientHeight,
      scroll: e.scrollHeight,
      top: e.scrollTop,
    }));
  assert(scroll.scroll > scroll.height);
  assert(scroll.height > 60);
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(os.tmpdir(), "refined-chat.png") });
  await p.keyboard.press("Escape");
  await p
    .locator("#stack")
    .getByRole("button", { name: "All", exact: true })
    .click();
  await p.getByRole("button", { name: /Show all \d+ tools/ }).click();
  assert((await p.locator("#stack article").count()) > 30);
  await p.getByRole("button", { name: "Show fewer tools" }).click();
  assert.equal(await p.locator("#stack article").count(), 8);
  await p.locator("#projects summary").first().click();
  assert(
    (await p.locator("#projects details").first().getAttribute("open")) !==
      null,
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(baseURL);
  assert.equal(
    await p
      .locator("#home .hero-enter")
      .first()
      .evaluate((e) => getComputedStyle(e).animationDuration),
    "1e-05s",
  );
  for (const image of [
    "rag-arena.jpg",
    "job-search.jpg",
    "alumni.jpg",
    "MS-3.jpg",
  ])
    assert.equal(
      (await p.request.get(baseURL + "/images/" + image)).status(),
      200,
    );
  assert.equal(
    (
      await p.request.get(baseURL + "/resume/Mrityunjay-Sahoo-Resume.pdf")
    ).status(),
    200,
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS: chat scrolling, disclosures, reduced motion, images, resume, no runtime errors.",
  );
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

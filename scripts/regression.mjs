import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";

const server = await preview({
  preview: { host: "127.0.0.1", port: 4176, strictPort: true },
});
const base = "http://127.0.0.1:4176";
const browser = await chromium.launch();
const errors = [];
const output = "node_modules/.checks";
fs.mkdirSync(output, { recursive: true });
async function check(width) {
  const reduced = width === 430;
  const p = await browser.newPage({
    viewport: { width, height: 850 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  p.setDefaultTimeout(6500);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const first = (s) => p.locator(s).first();
  const tap = (s) => first(s).tap();
  const shot = async (name) => {
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
      width + " " + name,
    );
    await p.screenshot({
      path: output + "/" + width + "-" + name + ".png",
      fullPage: true,
    });
  };
  const total = async (expected) =>
    assert.equal(
      await first("aside .total h3").innerText(),
      "₹" + expected.toLocaleString("en-IN"),
    );
  try {
    await p.goto(base + "/collection");
    await p.waitForSelector(".archive h1");
    for (let step = 0; step < 3; step++) {
      if (step === 1) {
        await tap("article .portrait");
        await tap(".crumb a:nth-child(2)");
      }
      if (step === 2) {
        await p.goBack();
        await p.waitForSelector(".detail");
        await p.goForward();
      }
      await p.waitForSelector(".archive h1");
      await p.waitForFunction(() => {
        const h = document.querySelector(".archive h1");
        return (
          h &&
          getComputedStyle(h).opacity === "1" &&
          getComputedStyle(h).transform === "none"
        );
      });
      assert.ok(
        await first(".archive h1").evaluate((h) => {
          const a = h.closest(".archive").getBoundingClientRect(),
            b = h.getBoundingClientRect();
          return (
            !h.children.length &&
            h.scrollWidth <= h.clientWidth &&
            b.top >= a.top &&
            b.bottom <= a.bottom &&
            b.right <= a.right
          );
        }),
      );
      assert.equal(await p.locator("html.lenis").count(), 0);
    }
    if (width <= 800) await tap(".filterToggle");
    await p.selectOption('[aria-label="All collections"]', "");
    if (width <= 800) await tap(".filterToggle");
    await p.waitForSelector('h1:text-is("THE HOUSE ARCHIVE")');
    await shot("archive");
    await tap("article .portrait");
    await p.waitForSelector(".info");
    await shot("detail");
    await first(".thumbs button").focus();
    await p.keyboard.press("ArrowLeft");
    await p.waitForSelector('.mainPhoto img[src="/h12.webp"]');
    await tap(".mainPhoto");
    await p.waitForSelector(".zoom");
    assert.ok(
      await first(".zoom").evaluate(
        (el) => el.scrollTop > 0 && el.scrollLeft > 0,
      ),
    );
    await p.keyboard.press("Escape");
    await tap('summary:text-is("Care instructions")');
    assert.ok(await first("details:nth-of-type(2)").evaluate((x) => x.open));
    await tap('summary:text-is("Check delivery")');
    await tap("details button");
    assert.equal(
      await first('[aria-label="Delivery PIN"]').getAttribute("aria-invalid"),
      "true",
    );
    await tap('button:has-text("Tailoring")');
    await tap('[aria-label="Increase quantity"]');
    await tap('button:text-is("Add to bag")');
    await p.waitForSelector("dialog .line");
    await shot("drawer");
    await tap("dialog .close");
    await tap('button:has-text("Unstitched")');
    await tap('button:text-is("Add to bag")');
    await p.waitForSelector("dialog .line:nth-of-type(2)");
    assert.equal(
      await p
        .locator('dialog [aria-label="Increase quantity"]:disabled')
        .count(),
      2,
    );
    await tap('dialog a[href="/bag"]');
    await p.waitForSelector("aside .total");
    await p.reload();
    await p.waitForSelector("aside .total");
    await total(41997);
    await tap('[aria-label="Decrease quantity"]');
    await total(27498);
    await tap('button:text-is("Remove")');
    await total(12999);
    await shot("bag");
    await tap(".line a");
    await tap(".products .portrait");
    await p.waitForURL("**/product/midnight");
    await tap('button:text-is("Buy now")');
    await p.waitForSelector(".checkout");
    await total(31498);
    await tap("text=Express air dispatch");
    await total(32248);
    await tap("text=Complimentary insured courier");
    await total(31498);
    await tap("aside button");
    await p.waitForSelector(".fieldError:not(:empty)");
    assert.equal(await p.locator('[aria-invalid="true"]').count(), 7);
    assert.equal(
      await p.evaluate(() => document.activeElement.name),
      "Full name",
    );
    await shot("errors");
    for (const [i, v] of [
      "  ",
      "invalid",
      "12",
      "  ",
      " ",
      " ",
      "000000",
    ].entries())
      await first("#checkout-" + i).fill(v);
    await first("aside button").press("Enter");
    assert.equal(await p.locator('[aria-invalid="true"]').count(), 7);
    for (const [i, v] of [
      "Sample Name",
      "sample@example.com",
      "+91 9876543210",
      "12 Lane",
      "Mumbai",
      "Maharashtra",
      "400001",
    ].entries())
      await first("#checkout-" + i).fill(v);
    assert.equal(await p.locator('[aria-invalid="true"]').count(), 0);
    await first("#checkout-6").press("Enter");
    await p.waitForURL("**/confirmation/*");
    assert.match(await first("aside").innerText(), /31,498/);
    await tap('[aria-label="Open menu"]');
    await tap('dialog a[href="/collection"]');
    await p.waitForSelector(".archive h1");
    console.log(width, "passed");
  } catch (e) {
    await p.screenshot({ path: output + "/failed-" + width + ".png" });
    console.error(width, p.url(), errors);
    throw e;
  } finally {
    await p.close();
  }
}
try {
  for (const widths of [[360, 390], [430, 768], [1024]])
    await Promise.all(widths.map(check));
  assert.deepEqual(errors, []);
  console.log("No console, page or HTTP errors");
} finally {
  await browser.close();
  await server.close();
}

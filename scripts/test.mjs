import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";

const browser = await chromium.launch();
const base = process.env.BASE_URL || "http://127.0.0.1:5173";
const errors = [];
async function run(width) {
  const mobile = width < 600;
  const p = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 900 },
    reducedMotion: mobile ? "reduce" : "no-preference",
  });
  p.setDefaultTimeout(9000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (["error"].includes(m.type())) errors.push(m.text().slice(0, 200));
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const L = (s) => p.locator(s).first();
  const click = (s) => L(s).click();
  const visit = async (url) => {
    await p.goto(base + url);
    await p.waitForSelector("main");
  };
  const shot = async (name) => {
    await p.waitForSelector("main");
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    await p.waitForTimeout(mobile ? 120 : 600);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
      name + " overflow " + width,
    );
    const path = "qa/" + width + "-" + name + ".png";
    await p.screenshot({ path, fullPage: true });
    await sharp(path)
      .resize(mobile ? 160 : 340)
      .png()
      .toFile("qa/thumb-" + width + "-" + name + ".png");
    console.log(width, name);
  };
  try {
    await visit("/");
    await p.waitForFunction(
      () =>
        !document.querySelector(".intro") &&
        Number(
          getComputedStyle(document.querySelector(".heroButtons a")).opacity,
        ) > 0.98 &&
        Number(
          getComputedStyle(document.querySelector("header .brand")).opacity,
        ) > 0.98,
    );
    if (!mobile) {
      for (let s of ["#collections", "#story", "#craft", ".campaign"]) {
        await L(s).scrollIntoViewIfNeeded();
        await p.waitForTimeout(400);
      }
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(900);
    }
    await shot("home");
    if (mobile) {
      await click('[aria-label="Open menu"]');
      await click('dialog a[href="/collection"]');
    } else await click(".heroButtons a");
    await p.waitForURL("**/collection");
    await p.waitForTimeout(1500);
    await p.mouse.move(1, 1);
    await shot("collection");
    if (mobile) await click(".filterToggle");
    for (const [name, value, count] of [
      ["All colours", "Emerald", 2],
      ["All fabrics", "Kanjivaram Silk", 1],
      ["All prices", "Under ₹20,000", 0],
    ]) {
      await L('select[aria-label="' + name + '"]').selectOption(value);
      await p.waitForFunction(
        (n) => document.querySelectorAll("article").length === n,
        count,
      );
      assert.equal(await p.locator("article").count(), count);
    }
    await click("text=Reset filters");
    await p.waitForTimeout(250);
    await L('select[aria-label="Featured"]').selectOption("Price high to low");
    await p.waitForTimeout(250);
    assert.match(await L("article").innerText(), /Emerald/);
    await click("text=Reset filters");
    await p.waitForTimeout(250);
    await click("article .save");
    await click("article .actions button");
    await click('dialog a[href="/product/royal"]');
    await p.waitForURL("**/product/royal");
    await shot("product");
    await click('[aria-label="Image 2"]');
    assert.equal(await L(".mainPhoto img").getAttribute("src"), "/p2.webp");
    await click(".mainPhoto");
    await p.waitForSelector(".zoom");
    await p.keyboard.press("Tab");
    assert.ok(
      await p.evaluate(() => document.activeElement.closest("dialog") !== null),
    );
    await p.keyboard.press("Escape");
    await click('button:text-is("Add to bag")');
    await click('dialog [aria-label="Increase quantity"]');
    await click('dialog a[href="/bag"]');
    await p.waitForURL("**/bag");
    await p.reload();
    await p.waitForSelector(".quantity");
    assert.equal(await L(".quantity").innerText(), "2");
    await click('[aria-label="Decrease quantity"]');
    await shot("bag");
    await click("aside a");
    await p.waitForURL("**/checkout");
    await click("aside button");
    assert.equal(await L("form").evaluate((f) => f.checkValidity()), false);
    for (const [i, v] of [
      "Anaya Rao",
      "anaya@example.com",
      "9876543210",
      "12 Sample Lane",
      "Mumbai",
      "Maharashtra",
      "400001",
    ].entries())
      await p.locator(".checkout input:not([type=radio])").nth(i).fill(v);
    await click("text=Express air dispatch");
    await click("text=UPI");
    await shot("checkout");
    assert.match(await L("aside button").innerText(), /13,749/);
    await click("aside button");
    await p.waitForURL("**/confirmation/*");
    await shot("confirmation");
    await click('main a[href="/account"]');
    await shot("account");
    await visit("/wishlist");
    await p.waitForSelector("article");
    await shot("wishlist");
    await click("article .save");
    assert.equal(await p.locator("article").count(), 0);
    await click('header [aria-label="Search"]');
    await L("dialog input").fill("midnight");
    await p.keyboard.press("Enter");
    await p.waitForURL("**/search?*");
    await shot("search");
    assert.equal(await p.locator("article").count(), 1);
    await click("article .actions button:last-child");
    await click('dialog button:text-is("Remove")');
    await p.keyboard.press("Escape");
    await click("header .brand");
    await p.waitForURL(base + "/");
    await p.waitForSelector(".heroButtons");
    await p.waitForFunction(
      () =>
        Number(
          getComputedStyle(document.querySelector(".heroButtons a")).opacity,
        ) > 0.98,
    );
    await click(".heroButtons a:last-child");
    await p.waitForTimeout(600);
    assert.ok(
      Math.abs(
        await L("#story").evaluate(
          (e) =>
            e.getBoundingClientRect().top -
            parseFloat(getComputedStyle(e).scrollMarginTop),
        ),
      ) < 10,
    );
  } catch (e) {
    await p.screenshot({ path: "qa/error" + width + ".png" });
    console.log(errors);
    throw e;
  } finally {
    await p.close();
  }
}
try {
  await Promise.all([run(1440), run(390)]);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  for (let path of [
    "/",
    "/collection",
    ...["royal", "midnight", "emerald", "heritage", "ivory", "panna"].map(
      (id) => "/product/" + id,
    ),
    "/account",
    "/bag",
    "/search",
    "/wishlist",
  ]) {
    await page.goto(base + path);
    await page.waitForSelector("main");
    for (let width of [360, 390, 430, 768, 1024, 1366, 1920]) {
      await page.setViewportSize({ width, height: 840 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
        path + " overflow " + width,
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log("Passed");
} finally {
  await browser.close();
}

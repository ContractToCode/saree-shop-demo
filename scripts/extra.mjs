import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("http://127.0.0.1:4173");
  await page.waitForSelector("main");
  const links = await page
    .locator("a")
    .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
  for (let href of links) {
    if (href.includes("#"))
      assert.equal(await page.locator("#" + href.split("#")[1]).count(), 1);
    else
      assert.match(
        href,
        /^\/(?:collection(?:\?edit=[0-4]|\?sort=Newest)?|product\/(royal|emerald|heritage|midnight|ivory|panna)|account|bag|search|wishlist)?$/,
      );
  }
  await page.fill(".subscribe input", "sample@example.com");
  await page.tap(".subscribe button");
  await page.waitForSelector("text=Unsubscribe");
  await page.tap('[aria-label="Open menu"]');
  await page.tap('dialog button:text-is("Collections")');
  await page.tap('dialog a[href="/collection?edit=2"]');
  await page.waitForSelector("article");
  await page.tap(".filterToggle");
  await page.selectOption('[aria-label="All collections"]', "1");
  await page.getByRole("heading", { name: "Bridal Heirlooms" }).waitFor();
  await page.tap("article a");
  await page.tap('summary:text-is("Check delivery")');
  await page.fill('[aria-label="Delivery PIN"]', "400001");
  await page.tap("details button");
  await page.waitForSelector("text=Estimated delivery in India");
  await page.tap('button:has-text("Tailoring")');
  await page.tap('[aria-label="Increase quantity"]');
  await page.tap('button:text-is("Buy now")');
  await page.waitForSelector(".checkout");
  assert.match(await page.locator("aside button").innerText(), /28,998/);
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth),
    360,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Passed mobile touch, newsletter, anchors, collections, delivery, tailoring, Buy Now and totals",
  );
} finally {
  await browser.close();
  await server.close();
}

import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4177, strictPort: true },
});
const b = await chromium.launch();
const dir = "node_modules/.checks/";
fs.mkdirSync(dir, { recursive: true });
try {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [430, 932],
  ]) {
    const page = await b.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 2,
      reducedMotion: width === 430 ? "reduce" : "no-preference",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.setDefaultTimeout(4500);
    const client = await page.context().newCDPSession(page);
    async function swipe(y) {
      for (let i = 0; i <= 8; i++) {
        await client.send("Input.dispatchTouchEvent", {
          type: i ? "touchMove" : "touchStart",
          touchPoints: [{ x: width * (0.8 - 0.065 * i), y }],
        });
        await page.waitForTimeout(34);
      }
      await client.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await page.waitForTimeout(550);
    }
    async function snap(name) {
      await page.waitForTimeout(450);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await page.screenshot({
        path: dir + width + "-" + name + ".png",
        scale: "css",
      });
    }
    await page.goto("http://127.0.0.1:4177");
    await page.waitForFunction(
      () =>
        document.querySelector(".heroButtons a") &&
        Number(
          getComputedStyle(document.querySelector(".heroButtons a")).opacity,
        ) > 0.99,
    );
    await snap("intro");
    await page.locator("#collections").evaluate((e) => e.scrollIntoView());
    await snap("rail");
    await swipe(242);
    await page.waitForSelector('.railNav small:text-is("02 / 05")');
    await page.tap('[aria-label="Next collection"]');
    await page.waitForSelector('.railNav small:text-is("03 / 05")');
    await page.tap('[aria-label="Open menu"]');
    await page.tap('dialog button:text-is("Collections")');
    await snap("menu");
    await page.tap('dialog a[href="/collection?edit=2"]');
    await page.waitForSelector(".archive");
    await page.waitForTimeout(750);
    await snap("catalogue");
    await page.tap(".portrait");
    await page.waitForSelector(".buyBar");
    await snap("purchase");
    await swipe(275);
    await page.waitForSelector('.mainPhoto img[src="/p2.webp"]');
    assert.equal(await page.locator("dialog").count(), 0);
    await page.tap(".buyBar button");
    await page.waitForSelector(".buyBar", { state: "hidden" });
    await snap("options");
    assert.ok(
      await page.locator(".purchase").evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.top > 60 && r.bottom <= innerHeight;
      }),
    );
    assert.deepEqual(errors, []);
    console.log(
      width,
      "passed collection and gallery swipes, menu, options bar",
    );
    await page.close();
  }
} finally {
  await b.close();
  await server.close();
}

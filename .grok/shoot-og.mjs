import { chromium } from "playwright";

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const name = await page.evaluate(() => {
  const el = document.querySelector(".name");
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    font: cs.fontFamily,
    size: cs.fontSize,
    width: Math.round(r.width),
    height: Math.round(r.height),
    left: Math.round(r.left),
    top: Math.round(r.top),
  };
});
const ar = await page.evaluate(() => {
  const el = document.querySelector(".ar");
  const r = el.getBoundingClientRect();
  return {
    font: getComputedStyle(el).fontFamily,
    text: el.textContent,
    width: Math.round(r.width),
    left: Math.round(r.left),
    top: Math.round(r.top),
  };
});
console.log(JSON.stringify({ name, ar }));
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });
await browser.close();

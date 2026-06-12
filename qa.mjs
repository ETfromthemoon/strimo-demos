import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = "http://localhost:4310";
mkdirSync("shots", { recursive: true });
const browser = await chromium.launch();
const report = {};

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 200));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

// Vertical pages: fullPage desktop + mobile
async function capturePage(route, { horizontal = false } = {}) {
  const key = route || "index";
  for (const view of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: view.width, height: view.height } });
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));
    await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 45000 });
    await scrollThrough(page);
    await page.waitForTimeout(700);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

    if (horizontal && view.name === "desktop") {
      // Capturar varias posiciones del riel horizontal
      const max = await page.evaluate(() => document.body.scrollHeight - window.innerHeight);
      for (const [i, frac] of [0.02, 0.28, 0.5, 0.72, 0.94].entries()) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(max * frac));
        await page.waitForTimeout(650);
        await page.screenshot({ path: `shots/RD-${key}-h${i}.jpg`, type: "jpeg", quality: 70 });
      }
    } else {
      await page.screenshot({ path: `shots/RD-${key}-${view.name}.jpg`, fullPage: view.name === "desktop", type: "jpeg", quality: 68 });
    }
    report[`${key}-${view.name}`] = { errs: errs.slice(0, 6), overflowPx: overflow };
    await ctx.close();
  }
}

await capturePage("hotel");
await capturePage("vina", { horizontal: true });
await capturePage("clinica");
await capturePage("restaurante");
await capturePage("inmobiliaria");

await browser.close();
console.log(JSON.stringify(report, null, 2));

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = "http://localhost:4310";
mkdirSync("shots", { recursive: true });
const browser = await chromium.launch();
const report = {};

async function vertical(route) {
  const key = route || "index";
  for (const view of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: view.width, height: view.height } });
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("pageerror", (e) => errs.push("PE: " + e.message));
    await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 45000 });
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 350));
    });
    await page.waitForTimeout(600);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.screenshot({ path: `shots/RD2-${key}-${view.name}.jpg`, fullPage: view.name === "desktop", type: "jpeg", quality: 66 });
    report[`${key}-${view.name}`] = { errs: errs.slice(0, 5), overflowPx: overflow };
    await ctx.close();
  }
}

// Viña: inner scroll-snap container — capturar varias secciones
async function vinaCapture() {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push("PE: " + e.message));
  await page.goto(`${base}/vina`, { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(800);
  // localizar el contenedor scrollable
  const info = await page.evaluate(() => {
    let el = null, max = 0;
    document.querySelectorAll("*").forEach((n) => {
      const s = getComputedStyle(n);
      if ((s.overflowY === "scroll" || s.overflowY === "auto") && n.scrollHeight - n.clientHeight > max) {
        max = n.scrollHeight - n.clientHeight;
        el = n;
      }
    });
    if (el) el.setAttribute("data-qa-scroll", "1");
    return { found: !!el, max };
  });
  const sc = info.found ? page.locator("[data-qa-scroll]") : null;
  for (let i = 0; i < 5; i++) {
    const frac = i / 4;
    if (sc) {
      await page.evaluate((f) => {
        const el = document.querySelector("[data-qa-scroll]");
        if (el) el.scrollTo(0, (el.scrollHeight - el.clientHeight) * f);
        else window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * f);
      }, frac);
    } else {
      await page.evaluate((f) => window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * f), frac);
    }
    await page.waitForTimeout(750);
    await page.screenshot({ path: `shots/RD2-vina-c${i}.jpg`, type: "jpeg", quality: 70 });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  report["vina-desktop"] = { errs: errs.slice(0, 5), overflowPx: overflow, scrollFound: info.found };
  await ctx.close();

  // móvil vina
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mp = await mctx.newPage();
  const merr = [];
  mp.on("console", (m) => { if (m.type() === "error") merr.push(m.text()); });
  await mp.goto(`${base}/vina`, { waitUntil: "networkidle", timeout: 45000 });
  await mp.waitForTimeout(800);
  await mp.screenshot({ path: "shots/RD2-vina-mobile.jpg", type: "jpeg", quality: 70 });
  const mov = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  report["vina-mobile"] = { errs: merr.slice(0, 5), overflowPx: mov };
  await mctx.close();
}

await vertical("");
await vertical("hotel");
await vertical("clinica");
await vertical("restaurante");
await vertical("inmobiliaria");
await vinaCapture();

await browser.close();
console.log(JSON.stringify(report, null, 2));

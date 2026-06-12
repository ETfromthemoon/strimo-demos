import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const routes = ["", "hotel", "vina", "clinica", "restaurante", "inmobiliaria"];
const base = "http://localhost:4310";
const outDir = "shots";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const errors = {};

for (const view of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const ctx = await browser.newContext({ viewport: { width: view.width, height: view.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));

  for (const r of routes) {
    const url = `${base}/${r}`;
    const key = `${r || "index"}-${view.name}`;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
      // Recorre la página para disparar los reveals (whileInView) y cargar imágenes lazy
      await page.evaluate(async () => {
        const step = Math.round(window.innerHeight * 0.7);
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 220));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 400));
      });
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${outDir}/${key}.jpg`, fullPage: view.name === "desktop", type: "jpeg", quality: 70 });
      // overflow horizontal check
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      errors[key] = { errs: [...errs], overflowPx: overflow };
      errs.length = 0;
    } catch (e) {
      errors[key] = { errs: ["GOTO FAIL: " + e.message], overflowPx: null };
    }
  }
  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(errors, null, 2));

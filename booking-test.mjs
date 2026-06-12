import { chromium } from "playwright";

const base = "http://localhost:4310";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const results = [];

async function enabledDays() {
  // botones de día habilitados dentro del calendario (excluye nav con aria-label)
  return page.locator("button:not([disabled])").filter({ hasText: /^\d{1,2}$/ });
}

async function testFlow(route, { range, pickTimeslot, submitText, confirmText }) {
  await page.goto(`${base}/${route}#reservar`, { waitUntil: "networkidle" });
  await page.goto(`${base}/${route}`, { waitUntil: "networkidle" });
  // ir al widget
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(900);

  const days = await enabledDays();
  const count = await days.count();
  if (count < 10) throw new Error(`pocos días habilitados (${count})`);
  await days.nth(4).click();
  if (range) await days.nth(9).click();

  if (pickTimeslot) {
    // primer slot habilitado (los timeslots son botones cortos tipo "19:00")
    const slot = page.locator("button:not([disabled])").filter({ hasText: /^\d{1,2}:\d{2}$/ }).first();
    await slot.click();
  }

  const btn = page.getByRole("button", { name: new RegExp(submitText, "i") });
  await btn.click();
  await page.getByText(new RegExp(confirmText, "i")).waitFor({ timeout: 5000 });
  const code = await page.locator("text=/^[A-Z]{2}-[A-Z0-9]{4}$/").first().textContent();
  results.push({ route, ok: true, code: code?.trim() });
}

try {
  await testFlow("hotel", { range: true, pickTimeslot: false, submitText: "Confirmar reserva", confirmText: "Reserva confirmada" });
} catch (e) { results.push({ route: "hotel", ok: false, err: e.message }); }
try {
  await testFlow("clinica", { range: false, pickTimeslot: true, submitText: "Agendar cita", confirmText: "Cita confirmada" });
} catch (e) { results.push({ route: "clinica", ok: false, err: e.message }); }
try {
  await testFlow("restaurante", { range: false, pickTimeslot: true, submitText: "Reservar mesa", confirmText: "Reserva confirmada" });
} catch (e) { results.push({ route: "restaurante", ok: false, err: e.message }); }

await browser.close();
console.log(JSON.stringify(results, null, 2));

/**
 * Runs axe-core (WCAG 2.0, 2.1, 2.2 A and AA plus best practices) on every page,
 * at desktop and phone widths, plus the form error state and the open mobile menu.
 * Usage: start the site (npm run build && npm start), then: npm run test:a11y
 * Optional: BASE_URL=https://preview-url npm run test:a11y
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");


const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const pages = [
  "/", "/free-check", "/pricing", "/how-it-works", "/demand-letter", "/agencies", "/about", "/faq",
  "/contact", "/contact?topic=demand-letter", "/privacy", "/terms", "/disclaimer", "/accessibility",
  "/thanks/free-check", "/thanks/contact", "/thanks/demand-letter", "/thanks/partner",
  "/order/thanks", "/verify", "/order/cancelled", "/this-page-does-not-exist",
];

async function audit(page, label) {
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(async (tags) => {
    // Open every FAQ so hidden answers are checked too.
    document.querySelectorAll("details").forEach((d) => (d.open = true));
    return await window.axe.run(document, { runOnly: { type: "tag", values: tags } });
  }, TAGS);
  const v = result.violations;
  console.log(`${v.length ? "FAIL" : "ok  "} ${label}  (${result.passes.length} rules passed, ${result.incomplete.length} need review)`);
  for (const x of v) {
    console.log(`     ${x.impact} ${x.id}: ${x.help}`);
    for (const n of x.nodes.slice(0, 3)) console.log(`       ${n.target.join(" ")}`);
  }
  return v.length;
}

const browser = await chromium.launch();
let failures = 0;
for (const [name, viewport] of [["desktop", { width: 1280, height: 900 }], ["phone", { width: 375, height: 800 }]]) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    failures += await audit(page, `${name} ${p}`);
  }
  // Form error state.
  await page.goto(BASE + "/free-check", { waitUntil: "networkidle" });
  await page.waitForTimeout(2600);
  await page.click("button[type=submit]");
  await page.waitForSelector(".error-summary");
  failures += await audit(page, `${name} /free-check (errors shown)`);
  // Open mobile menu.
  if (name === "phone") {
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.click(".nav__toggle");
    failures += await audit(page, `${name} / (menu open)`);
  }
  await ctx.close();
}
await browser.close();
console.log(failures ? `\n${failures} violation group(s) found.` : "\nNo axe violations found.");
process.exit(failures ? 1 : 0);

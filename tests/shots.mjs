// node tests/shots.mjs <width> <height> [ids,comma] [outdir]
import { chromium } from "playwright"; import fs from "fs";
const [w = 1440, h = 900, ids = "", dir = "source-media/shots"] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ channel: undefined }), c = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 800, hasTouch: +w < 800, deviceScaleFactor: 1 });
const p = await c.newPage(); const log = [];
p.on("console", (m) => ["error", "warning"].includes(m.type()) && log.push(m.text())); p.on("pageerror", (e) => log.push("PAGEERR " + e.message)); p.on("requestfailed", (r) => !/\.mp4/.test(r.url()) && log.push("FAIL " + r.url()));
await p.addInitScript(() => localStorage.setItem("cp-intro", "1"));
await p.goto("http://localhost:3000/", { waitUntil: "load" }); await p.waitForTimeout(1500);
const all = ["top", "about", "showreel", "work", "storyrise", "flamingles", "urban-basic", "lead", "lab", "toolkit", "journey", "contact", "foot"], want = ids ? ids.split(",") : all;
// walk the page so every one-shot trigger fires
const H = await p.evaluate(() => document.documentElement.scrollHeight);
if (want[0] !== "top" || want.length > 1) { if (want.includes("top")) await p.screenshot({ path: `${dir}/${w}-top.jpg`, quality: 80, type: "jpeg" }); for (let y = 0; y < H; y += h * 0.6) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await p.waitForTimeout(130); } await p.waitForTimeout(900); }
else await p.screenshot({ path: `${dir}/${w}-top.jpg`, quality: 80, type: "jpeg" });
await p.addStyleTag({ content: ".nav,.skip{display:none!important}" });
for (const id of want.filter((x) => x !== "top")) {
  const l = p.locator(id === "foot" ? ".foot" : "#" + id); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  await l.screenshot({ path: `${dir}/${w}-${id}.jpg`, quality: 80, type: "jpeg" });
}
console.log("height", H, "overflow", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); console.log([...new Set(log)].join("\n")); await b.close();

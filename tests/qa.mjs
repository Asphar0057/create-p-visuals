// Functional, accessibility and link checks against a running build: npm run build && npm start, then npm test
import { chromium } from "playwright"; import Axe from "@axe-core/playwright"; import fs from "fs";
const URL_ = process.env.URL ?? "http://localhost:3000"; const b = await chromium.launch({ channel: process.env.CHANNEL }); let bad = 0;
const ok = (n, v, x = "") => { if (!v) bad++; console.log(v ? "pass" : "FAIL", n, v ? "" : x); };
const open = async (o = {}, path = "/", seen = true) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, permissions: ["clipboard-read", "clipboard-write"], ...o }); const p = await c.newPage(); p.log = []; p.on("console", (m) => ["error", "warning"].includes(m.type()) && p.log.push(m.text())); p.on("pageerror", (e) => p.log.push(e.message)); p.on("response", (r) => r.status() >= 400 && p.log.push(r.status() + " " + r.url())); if (seen) await p.addInitScript(() => localStorage.setItem("cp-intro", "1")); await p.goto(URL_ + path); await p.waitForTimeout(1200); return p; };
const v = (p, s, f) => p.locator(s + " video[data-player]").evaluate(f);

{ const c = await b.newContext(); const p = await c.newPage(); await p.goto(URL_, { waitUntil: "commit" }); await p.waitForSelector(".intro-skip", { state: "visible" }); const t = Date.now(); ok("intro shows on first visit", true); await p.waitForFunction(() => !document.documentElement.classList.contains("intro-on")); ok("intro ends by itself in under 2.5s", Date.now() - t < 2500, Date.now() - t); await p.reload(); ok("intro does not repeat", !(await p.evaluate(() => document.documentElement.classList.contains("intro-on")))); 
  const c2 = await b.newContext(); const q = await c2.newPage(); await q.goto(URL_, { waitUntil: "commit" }); await q.waitForTimeout(400); await q.click(".intro-skip", { timeout: 1500 }).catch(() => {}); await q.waitForTimeout(60); ok("intro can be skipped", !(await q.evaluate(() => document.documentElement.classList.contains("intro-on")))); }

const p = await open();
await p.click("[data-play-reel]"); await p.waitForTimeout(2500);
ok("hero button plays the reel", await v(p, "#reel-player", (e) => !e.paused && e.currentTime > 0.3), await v(p, "#reel-player", (e) => [e.paused, e.currentTime, e.error?.message].join()));
ok("reel is muted", await v(p, "#reel-player", (e) => e.muted));
await p.keyboard.press("k"); await p.waitForTimeout(150); ok("K pauses", await v(p, "#reel-player", (e) => e.paused));
const t0 = await v(p, "#reel-player", (e) => e.currentTime); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(200); ok("arrow key seeks 5s", Math.abs((await v(p, "#reel-player", (e) => e.currentTime)) - t0 - 5) < 0.6);
const sb = await p.locator("#reel-player .scrub").boundingBox(); await p.mouse.click(sb.x + sb.width * 0.5, sb.y + sb.height / 2); await p.waitForTimeout(400); ok("scrubbing works", Math.abs((await v(p, "#reel-player", (e) => e.currentTime / e.duration)) - 0.5) < 0.04);
await p.keyboard.press("k"); await p.waitForTimeout(1500); const cue = await p.locator(".cue-t").innerText(); ok("cue sheet follows playback", !/^rat race$/i.test(cue), cue);
await p.locator("#reel-player").getByLabel("Toggle fullscreen").click(); await p.waitForTimeout(500); ok("fullscreen opens", await p.evaluate(() => !!document.fullscreenElement)); await p.evaluate(() => document.exitFullscreen()); await p.waitForTimeout(300);
await p.evaluate(() => scrollTo({ top: document.querySelector("#storyrise").offsetTop, behavior: "instant" })); await p.waitForTimeout(500); ok("reel pauses off screen", await v(p, "#reel-player", (e) => e.paused));

for (const [t, n] of [["Creative", 8], ["Socials", 3], ["Events", 4], ["Mini-Doc", 2], ["Selected", 8]]) { await p.locator(".tabs button", { hasText: t }).click(); ok(`filter ${t}`, (await p.locator(".arc-i").count()) === n, await p.locator(".arc-i").count()); }
const card = p.locator(".arc-i").first(); await card.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); await card.hover(); await p.waitForTimeout(700); ok("hover starts one preview", (await p.locator(".frame video").count()) === 1 && (await p.locator(".frame video").evaluate((e) => e.muted && !e.paused)));
await card.click(); await p.waitForTimeout(400); ok("viewer opens", await p.locator("#viewer").evaluate((e) => e.open)); ok("viewer has the right film", /tribulations/i.test(await p.locator("#viewer-title").innerText()));
await p.locator("#viewer .player-big").click(); await p.waitForFunction(() => document.querySelector("#viewer video[data-player]").currentTime > 0.3, null, { timeout: 9000 }).catch(() => {}); ok("project film plays with sound", await v(p, "#viewer", (e) => !e.paused && !e.muted && e.currentTime > 0.2 && e.webkitAudioDecodedByteCount !== 0));
await p.locator("#viewer").getByLabel("Mute").click(); ok("mute works", await v(p, "#viewer", (e) => e.muted)); await p.locator("#viewer").getByLabel("Volume").fill("0.5"); ok("volume works", await v(p, "#viewer", (e) => e.volume === 0.5 && !e.muted));
await p.getByLabel("Next film").click(); await p.waitForTimeout(300); ok("next film", /camping heroes/i.test(await p.locator("#viewer-title").innerText()));
await p.keyboard.press("Escape"); await p.waitForTimeout(300); ok("escape closes and focus returns", await p.evaluate(() => !document.querySelector("#viewer").open && document.activeElement?.classList.contains("arc-i")), await p.evaluate(() => document.activeElement?.className));
for (const s of [".sd", ".con-links a[download]"]) { const [d] = await Promise.all([p.waitForEvent("download"), p.locator(s).click()]); const f = await d.path(); ok("resume downloads " + s, fs.statSync(f).size > 50000 && fs.readFileSync(f).subarray(0, 4).toString() === "%PDF"); }
await p.locator(".copy").click(); ok("copy email", (await p.evaluate(() => navigator.clipboard.readText())) === "pranavramc7@gmail.com" && (await p.locator(".copy").innerText()) === "Copied");
ok("mailto brief", /^mailto:pranavramc7@gmail\.com\?subject=/.test(await p.locator(".con-act .tag-btn").getAttribute("href")));
await p.locator(".kit-list button").first().click(); ok("toolkit opens a layer", await p.locator("#kit-finish").isVisible());
await p.locator(".jou-t button").first().click(); ok("timeline clip shows details", /urban basic/i.test(await p.locator(".jou-mon h3").innerText()));
for (const [l, id] of [["Work", "work"], ["About", "about"], ["The Lab", "lab"], ["Contact", "contact"]]) { await p.locator(".nav-links a", { hasText: l }).click(); await p.waitForTimeout(2600); const y = await p.locator("#" + id).evaluate((e) => e.getBoundingClientRect().top); ok("nav " + l, Math.abs(y) < 130, y); }
for (let y = 0, H = await p.evaluate(() => document.body.scrollHeight); y < H; y += 700) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await p.waitForTimeout(60); } await p.waitForTimeout(800);
ok("no broken images", !(await p.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src))).length);
ok("no console errors on home", !p.log.length, [...new Set(p.log)].join(" | "));

const m = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await m.click(".nav-btn"); ok("mobile menu opens", await m.locator("#menu").isVisible()); await m.locator("#menu a", { hasText: "Lab" }).click(); await m.waitForTimeout(1800); ok("mobile menu navigates and closes", !(await m.locator("#menu").isVisible()) && Math.abs(await m.locator("#lab").evaluate((e) => e.getBoundingClientRect().top)) < 130);
await m.locator(".lab-hero").scrollIntoViewIfNeeded(); await m.locator(".lab-hero").tap(); await m.waitForTimeout(400); await m.locator("#viewer .player-big").tap(); await m.waitForTimeout(1500); ok("mobile film plays inline", await v(m, "#viewer", (e) => !e.paused && e.playsInline));

const n = await open({ javaScriptEnabled: false }); ok("readable without JavaScript", (await n.locator("#contact").isVisible()) && (await n.locator(".arc-i").count()) === 8);
const r = await open({ reducedMotion: "reduce" }); ok("reduced motion: no scroll animation", (await r.evaluate(() => document.getAnimations().length)) === 0);

const seen = await p.evaluate(() => [...document.querySelectorAll("a[href^='/work/']")].map((a) => a.getAttribute("href"))); const map = await (await p.request.get(URL_ + "/sitemap.xml")).text(); const works = [...new Set([...seen, ...[...map.matchAll(/\/work\/[a-z0-9-]+\//g)].map((x) => x[0])])];
ok("17 case files", works.length === 17, works.length);
const w = await open({}, works[0]); for (const u of works) { w.log.length = 0; await w.goto(URL_ + u); await w.locator(".player-big").click(); await w.waitForTimeout(900); const s = await w.evaluate(() => { const e = document.querySelector("video[data-player]"); return { t: e.currentTime, err: e.error?.message, over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll("h1").length }; }); ok("case " + u, s.t > 0 && !s.err && s.over <= 0 && s.h1 === 1 && !w.log.length, JSON.stringify(s) + w.log.join()); }
const nf = await p.request.get(URL_ + "/nope/"); ok("custom 404", nf.status() === 404 && /Missing frame/.test(await nf.text()));
for (const f of ["/og.jpg", "/icon.svg", "/robots.txt"]) ok(f, (await p.request.get(URL_ + f)).ok());

for (const [u, o] of [["/", {}], ["/", { viewport: { width: 390, height: 844 } }], [works[0], {}], [works[2], {}]]) { const a = await open({ ...o, reducedMotion: "reduce" }, u); const res = await new Axe({ page: a }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze(); ok(`axe ${u} ${o.viewport?.width ?? 1440}`, !res.violations.length, "\n" + res.violations.map((x) => `  ${x.id} (${x.nodes.length}): ` + x.nodes.slice(0, 6).map((y) => y.target + " " + (y.any[0]?.message ?? "").slice(0, 130)).join("\n    ")).join("\n")); }
console.log(bad ? `\n${bad} failing` : "\nall passing"); await b.close(); process.exit(bad ? 1 : 0);

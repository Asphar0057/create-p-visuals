// Renders the Open Graph card from the live hero: needs the site running on :3000
import { chromium } from "playwright"; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.addInitScript(() => localStorage.setItem("cp-intro", "1")); await p.goto("http://localhost:3000/"); await p.addStyleTag({ content: ".nav,.htl,.hero-cta,.hero-note,.k1{display:none!important}.hero{--u:12px!important;padding-top:14px!important;min-height:630px!important}.hero-stage{height:620px!important}" }); await p.waitForTimeout(1500);
await p.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 88 }); await b.close();

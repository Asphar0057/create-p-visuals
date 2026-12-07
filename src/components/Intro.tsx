"use client";
import { useEffect, useRef } from "react";
import { Wordmark } from "./Art";

/** Under 1.4 seconds, once per browser, skippable. CSS drives it; the inline script in layout decides whether it shows at all. */
export function Intro() {
  const el = useRef<HTMLDivElement>(null);
  // Unlock the chapters below the fold: one per idle moment, or all at once as soon as someone does anything.
  useEffect(() => {
    const h = document.documentElement; if (!h.classList.contains("cv")) return;
    const q = [...document.querySelectorAll("main>section:nth-child(n+3),.foot")], on = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"]; let t = 0;
    const all = () => { clearTimeout(t); h.classList.remove("cv"); on.forEach((e) => removeEventListener(e, all, true)); };
    const next = () => { const s = q.shift(); if (!s) return all(); s.classList.add("go"); t = window.setTimeout(next, 120); };
    on.forEach((e) => addEventListener(e, all, { capture: true, passive: true })); t = window.setTimeout(next, 1500);
    return all;
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    if (!h.classList.contains("intro-on")) return;
    const end = () => { h.classList.remove("intro-on"); clearTimeout(t); removeEventListener("keydown", end); dispatchEvent(new Event("intro-done")); };
    const t = setTimeout(end, 1370);
    addEventListener("keydown", end); const n = el.current; n?.addEventListener("click", end);
    return () => { clearTimeout(t); removeEventListener("keydown", end); n?.removeEventListener("click", end); };
  }, []);
  return (
    <div ref={el} className="intro">
      <div className="intro-view"><p className="disp" aria-hidden="true">Rendering<br />the multiverse</p><Wordmark /></div>
      <div className="intro-tl" aria-hidden="true">{[["b", 4, 40], ["r", 20, 52], ["y", 34, 60], ["c", 8, 80]].map(([c, l, w], i) => <div key={i}><small>{["V3", "V2", "V1", "A1"][i]}</small><i className={`c-${c}`} style={{ left: `${l}%`, width: `${w}%`, animationDelay: `${i * 0.09}s` }} /></div>)}<b /></div>
      <button type="button" className="intro-skip">Skip intro</button>
    </div>
  );
}

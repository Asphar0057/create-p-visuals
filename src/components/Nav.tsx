"use client";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./Art";
import { person } from "@/content/site";

const items = [["Work", "work"], ["About", "about"], ["The Lab", "lab"], ["Contact", "contact"]] as const;
export function Nav({ home }: { home?: boolean }) {
  const [open, setOpen] = useState(false), head = useRef<HTMLSpanElement>(null), menu = useRef<HTMLDivElement>(null), btn = useRef<HTMLButtonElement>(null);
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  useEffect(() => {
    let raf = 0;
    const f = () => { raf = 0; const h = document.documentElement; const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (head.current) head.current.style.transform = `translateX(${k * h.clientWidth}px)`; };
    const on = () => { raf ||= requestAnimationFrame(f); };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); f();
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    if (!open) return;
    menu.current?.querySelector("a")?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key === "Tab") { const f = [btn.current!, ...menu.current!.querySelectorAll("a")]; const i = f.indexOf(document.activeElement as HTMLAnchorElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    };
    addEventListener("keydown", k); return () => { removeEventListener("keydown", k); document.documentElement.classList.remove("locked"); };
  }, [open]);
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <a className="nav-mark" href={home ? "#top" : "/"}><Wordmark /></a>
      <nav className="nav-links" aria-label="Main">
        {items.map(([n, id]) => <a key={id} href={to(id)}>{n}</a>)}
        <a className="nav-reel" href={to("showreel")}><span>Showreel</span></a>
      </nav>
      <button ref={btn} type="button" className="nav-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <div className="nav-ruler" aria-hidden="true"><span ref={head} /></div>
      <div id="menu" ref={menu} className="menu" hidden={!open}>
        <p className="mono">Tracks</p>
        <ol>{[["Showreel", "showreel"], ...items].map(([n, id], i) => <li key={id}><a href={to(id)} onClick={() => setOpen(false)}><small>V{i + 1}</small><span>{n}</span></a></li>)}</ol>
        <p className="menu-foot"><a href={`mailto:${person.email}`}>{person.email}</a></p>
      </div>
    </header>
  );
}

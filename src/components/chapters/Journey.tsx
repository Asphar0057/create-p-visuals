"use client";
import { useEffect, useRef, useState } from "react";
import { experience } from "@/content/site";
import { bySlug } from "@/content/projects";

const m = (s: string) => { const [y, k] = s.split("-").map(Number); return (y - 2023) * 12 + k - 7; };
const SPAN = 49, pos = (s: string) => (m(s) / SPAN) * 100;
const films: [string, string][] = [["utsav-mixed-media", "2024-03"], ["rat-race", "2024-05"], ["one-bms", "2024-07"], ["spotify-pro", "2024-09"], ["article-19-end-film", "2024-10"], ["ttt", "2025-01"], ["dark-truth", "2025-03"], ["not-your-average", "2025-09"], ["oude-haven", "2026-02"], ["camping-heroes", "2026-04"], ["sietse-teaser", "2026-07"]];
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nice = (s: string) => `${M[+s.slice(5) - 1]} ${s.slice(0, 4)}`;
const tracks = [["Work", "work"], ["Freelance", "freelance"], ["Education", "education"]] as const;

export function Journey() {
  const [sel, setSel] = useState(0), [ph, setPh] = useState(6), sec = useRef<HTMLElement>(null), manual = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const f = () => {
      raf = 0; const r = sec.current?.getBoundingClientRect(); if (!r || manual.current || innerWidth < 860) return;
      const k = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / (r.height * 0.8))), x = 2 + k * 88; setPh(x);
      let s = 0; experience.forEach((e, i) => { if (pos(e.start) <= x) s = i; }); setSel(s);
    };
    const on = () => { raf ||= requestAnimationFrame(f); }; addEventListener("scroll", on, { passive: true }); f();
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const pick = (i: number) => { manual.current = true; setSel(i); setPh(pos(experience[i].start) + 0.6); };
  const cur = experience[sel];
  return (
    <section id="journey" ref={sec} className="jou" aria-labelledby="jou-h">
      <div className="jou-top"><h2 id="jou-h" className="disp">The edit<br />so far</h2>
        <div className="jou-mon" aria-hidden="true"><p className="mono">{nice(cur.start)} to {nice(cur.end)}</p><h3>{cur.org}</h3><p className="jou-role">{cur.role}</p><ul>{cur.points.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
      <div className="jou-tl" role="group" aria-label="Career timeline. Choose a clip for details">
        <div className="jou-years mono" aria-hidden="true"><div>{[2024, 2025, 2026, 2027].map((y) => <span key={y} style={{ left: `${pos(`${y}-01`)}%` }}>{y}</span>)}</div></div>
        {tracks.map(([n, id]) => (
          <div key={n} className={`jou-t t-${id}`}><span className="jou-n">{n}</span><div>
            {experience.map((e, i) => ({ e, i })).filter(({ e }) => e.track === id).map(({ e, i }, k) => <button key={i} type="button" className={m(e.end) - m(e.start) < 4 ? "sh" : undefined} aria-pressed={sel === i} onClick={() => pick(i)} style={{ left: `${pos(e.start)}%`, width: `${((m(e.end) - m(e.start) + 1) / SPAN) * 100}%`, "--k": id === "freelance" ? 0 : k % 2 } as React.CSSProperties}><b>{e.org}</b><span className="sr">, {e.role}, {nice(e.start)} to {nice(e.end)}. {e.points.join(" ")}</span></button>)}</div></div>
        ))}
        <div className="jou-t t-film"><span className="jou-n">Films</span><div>{films.map(([s, d]) => <a key={s} href={`/work/${s}/`} style={{ left: `${pos(d)}%` }} aria-label={`${bySlug(s).title}, ${nice(d)}`}><i /><em>{bySlug(s).title}</em></a>)}</div></div>
        <div className="jou-ph" aria-hidden="true"><span style={{ left: `${ph}%` }} /></div>
      </div>
      <ol className="jou-list">{[...experience].reverse().map((e) => <li key={e.org} className={`l-${e.track}`}><p className="mono">{nice(e.start)} to {nice(e.end)}</p><h3>{e.org}</h3><p className="jou-role">{e.role}</p><ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul></li>)}</ol>
    </section>
  );
}

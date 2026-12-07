"use client";
import { useEffect, useRef, useState } from "react";
import { bySlug, isPortrait, media, projects } from "@/content/projects";
import { Player } from "./Player";
import { Reg, Tape } from "./Art";

const kindLabel = { client: "Client work", campus: "Campus and festival", personal: "Personal work" };
export function Viewer() {
  const dlg = useRef<HTMLDialogElement>(null), back = useRef<HTMLElement | null>(null), [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    const open = (e: Event) => { back.current ??= document.activeElement as HTMLElement; setSlug((e as CustomEvent<string>).detail); };
    window.addEventListener("open-project", open);
    return () => window.removeEventListener("open-project", open);
  }, []);
  useEffect(() => {
    const d = dlg.current; if (!d || !slug) return;
    if (!d.open) { d.showModal(); document.documentElement.classList.add("locked"); }
    d.scrollTop = 0;
  }, [slug]);
  const closed = () => { setSlug(null); document.documentElement.classList.remove("locked"); back.current?.focus({ preventScroll: true }); back.current = null; };
  const p = slug ? bySlug(slug) : null;
  const step = (n: number) => p && setSlug(projects[(projects.indexOf(p) + n + projects.length) % projects.length].slug);
  return (
    <dialog id="viewer" ref={dlg} className={`viewer ${p && isPortrait(p) ? "is-tall" : ""}`} onClose={closed} aria-labelledby="viewer-title" onClick={(e) => e.target === dlg.current && dlg.current.close()}>
      {p && (
        <div className="viewer-in" key={p.slug}>
          <div className="viewer-film"><Player src={media.video(p.slug)} poster={media.poster(p.slug)} label={p.title} ratio={p.width / p.height} /></div>
          <div className="viewer-note">
            <Tape className="t1" /><Reg className="reg" />
            <p className="mono">{kindLabel[p.kind]} / {p.year}</p>
            <h2 id="viewer-title" className="disp">{p.title}</h2>
            <p className="hand">{p.logline}</p>
            <p>{p.description}</p>
            <dl className="facts"><div><dt>Client</dt><dd>{p.client}</dd></div><div><dt>Role</dt><dd>{p.role}</dd></div><div><dt>Format</dt><dd>{p.format}</dd></div></dl>
            {p.note && <p className="small">{p.note}</p>}
            <div className="viewer-go"><a className="tag-btn" href={`/work/${p.slug}/`}>Open the case file</a><span><button type="button" onClick={() => step(-1)} aria-label="Previous film">&#8592;</button><button type="button" onClick={() => step(1)} aria-label="Next film">&#8594;</button></span></div>
          </div>
          <button type="button" className="viewer-x" onClick={() => dlg.current?.close()} aria-label="Close film"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 6L34 34M33 7L7 33" /></svg></button>
        </div>
      )}
    </dialog>
  );
}

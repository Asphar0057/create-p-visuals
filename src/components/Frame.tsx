"use client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { bySlug, isPortrait, media } from "@/content/projects";

let live: { stop: () => void } | null = null; // only one preview in the whole page runs at a time

/** A project image that plays a short muted preview on hover, focus, or when centred on touch screens.
    It is a real link to the case file; on the home page the click opens the viewer instead. */
export function Frame({ slug, className = "", still, children, label = true, eager, thumb }: { slug: string; className?: string; still?: number; children?: ReactNode; label?: boolean; eager?: boolean; thumb?: boolean }) {
  const p = bySlug(slug), [on, setOn] = useState(false), root = useRef<HTMLAnchorElement>(null), me = useRef({ stop: () => setOn(false) });
  const start = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (live !== me.current) live?.stop();
    live = me.current; setOn(true);
  };
  const stop = () => { setOn(false); if (live === me.current) live = null; };
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches || !root.current) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "-38% 0px -38% 0px" });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const open = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (!document.getElementById("viewer")) return;
    e.preventDefault(); stop();
    window.dispatchEvent(new CustomEvent("open-project", { detail: slug }));
  };
  return (
    <a ref={root} href={`/work/${slug}/`} className={`frame ${on ? "is-on" : ""} ${className}`} onClick={open} onPointerEnter={(e) => e.pointerType === "mouse" && start()} onPointerLeave={stop} onFocus={start} onBlur={stop} aria-label={children ? undefined : `${p.title}, ${p.format} for ${p.client}`}>
      <span className="frame-pic" style={{ aspectRatio: `${p.width}/${p.height}` }}>
        <img src={thumb ? media.thumb(slug) : still ? media.still(slug, still) : media.posterSm(slug)} srcSet={still || thumb ? undefined : `${media.posterSm(slug)} ${isPortrait(p) ? 480 : 720}w, ${media.poster(slug)} ${isPortrait(p) ? 1080 : 1600}w`} sizes={isPortrait(p) ? "(max-width:760px) 60vw, 26vw" : "(max-width:760px) 92vw, 55vw"} alt="" loading={eager ? "eager" : "lazy"} decoding="async" width={p.width} height={p.height} />
        {on && <video src={media.preview(slug)} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} />}
        {label && <span className="frame-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3L21 12L5 21Z" /></svg></span>}
      </span>
      {children}
    </a>
  );
}

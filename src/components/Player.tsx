"use client";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { tc } from "@/content/projects";

interface Props { src: string; poster: string; label: string; ratio: number; silent?: boolean; autoStart?: boolean; children?: ReactNode; onTime?: (t: number) => void; seekRef?: React.RefObject<((t: number) => void) | null>; id?: string; marks?: number[] }

export function Player({ src, poster, label, ratio, silent, autoStart, children, onTime, seekRef, id, marks }: Props) {
  const box = useRef<HTMLDivElement>(null), v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false), [t, setT] = useState(0), [d, setD] = useState(0);
  const [vol, setVol] = useState(1), [muted, setMuted] = useState(!!silent);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const toggle = useCallback(() => { const e = v.current; if (!e) return; if (e.paused) e.play().catch(() => {}); else e.pause(); }, []);
  const seek = useCallback((x: number) => { const e = v.current; if (!e) return; e.currentTime = Math.max(0, Math.min(x, e.duration || x)); setT(e.currentTime); }, []);
  const full = useCallback(() => {
    const e = v.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current?.requestFullscreen) box.current.requestFullscreen().catch(() => {});
    else e?.webkitEnterFullscreen?.();
  }, []);

  useEffect(() => {
    if (!seekRef) return;
    seekRef.current = (x) => { seek(x); v.current?.play().catch(() => {}); };
    return () => { seekRef.current = null; };
  }, [seek, seekRef]);

  useEffect(() => {
    const e = v.current; if (!e) return;
    if (autoStart) e.play().catch(() => {});
    const io = new IntersectionObserver(([x]) => { if (!x.isIntersecting && !document.fullscreenElement) e.pause(); }, { threshold: 0.05 });
    io.observe(e);
    let raf = 0;
    const tick = () => { setT(e.currentTime); onTime?.(e.currentTime); raf = requestAnimationFrame(tick); };
    const on = () => { setPlaying(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); document.querySelectorAll("video[data-player]").forEach((o) => o !== e && (o as HTMLVideoElement).pause()); };
    const off = () => { setPlaying(false); cancelAnimationFrame(raf); setT(e.currentTime); };
    e.addEventListener("play", on); e.addEventListener("pause", off);
    return () => { io.disconnect(); cancelAnimationFrame(raf); e.removeEventListener("play", on); e.removeEventListener("pause", off); };
  }, [autoStart, onTime]);

  const key = (ev: KeyboardEvent) => {
    const tag = (ev.target as HTMLElement).tagName, k = ev.key.toLowerCase();
    if ((k === " " || k === "enter") && (tag === "BUTTON" || tag === "A")) return;
    if (tag === "INPUT" && k.startsWith("arrow")) return;
    const e = v.current!;
    const act: Record<string, () => void> = { " ": toggle, k: toggle, arrowleft: () => seek(e.currentTime - 5), arrowright: () => seek(e.currentTime + 5), m: () => { e.muted = !e.muted; }, f: full, home: () => seek(0) };
    if (act[k] && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); act[k](); }
  };
  const pc = d ? (t / d) * 100 : 0;

  return (
    <div ref={box} id={id} className={`player ${playing ? "is-playing" : ""} is-${state}`} role="group" aria-label={`Video player: ${label}`} tabIndex={0} onKeyDown={key} style={{ "--ratio": ratio } as React.CSSProperties}>
      <div className="player-screen">
        <video ref={v} data-player src={src} poster={poster} preload="none" playsInline muted={muted} aria-label={label} onClick={toggle}
          onLoadedMetadata={(e) => setD(e.currentTarget.duration)} onWaiting={() => setState("loading")} onLoadStart={() => setState("loading")} onSuspend={() => setState((s) => (s === "loading" ? "idle" : s))} onCanPlay={() => setState("ready")} onPlaying={() => setState("ready")} onError={() => setState("error")}
          onVolumeChange={(e) => { setMuted(e.currentTarget.muted); setVol(e.currentTarget.volume); }} onEnded={() => setPlaying(false)} />
        {children}
        {state === "error" ? (
          <div className="player-msg" role="alert"><b>Dropped frame.</b><span>This film didn&rsquo;t load. Check your connection and try again.</span><button type="button" onClick={() => { setState("idle"); v.current?.load(); }}>Reload film</button></div>
        ) : !playing && (
          <button type="button" className="player-big" onClick={toggle} aria-label={t > 0 ? `Resume ${label}` : `Play ${label}`}><svg viewBox="0 0 100 100" aria-hidden="true"><path className="pb-b" d="M22 12L92 52L24 94Z" /><path className="pb-a" d="M16 6L86 46L18 88Z" /></svg></button>
        )}
        {state === "loading" && playing && <div className="player-load" role="status"><i /><i /><i /><i /><span className="sr">Loading film</span></div>}
      </div>
      <div className="player-bar">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"}><svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M4 3H10V21H4ZM14 3H20V21H14Z" /> : <path d="M4 2L22 12L4 22Z" />}</svg></button>
        <div className="scrub">
          <div className="scrub-track" aria-hidden="true">{marks?.map((m) => <i key={m} style={{ left: `${d ? (m / d) * 100 : 0}%` }} />)}<b style={{ width: `${pc}%` }} /><em style={{ left: `${pc}%` }} /></div>
          <input type="range" min={0} max={d || 1} step={0.04} value={t} onChange={(e) => seek(+e.target.value)} aria-label="Seek" aria-valuetext={`${Math.floor(t)} of ${Math.floor(d)} seconds`} />
        </div>
        <span className="player-tc" aria-hidden="true">{tc(t)}<small> / {tc(d)}</small></span>
        {silent ? <span className="player-silent">Silent cut</span> : (
          <span className="player-vol">
            <button type="button" onClick={() => { if (v.current) v.current.muted = !v.current.muted; }} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8H7L13 3V21L7 16H2Z" />{muted ? <path d="M16 8L22 16M22 8L16 16" className="ln" /> : <path d="M16 8Q19 12 16 16M19 5Q24 12 19 19" className="ln" />}</svg></button>
            <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : vol} onChange={(e) => { const x = v.current; if (x) { x.volume = +e.target.value; x.muted = +e.target.value === 0; } }} aria-label="Volume" />
          </span>
        )}
        <button type="button" onClick={full} aria-label="Toggle fullscreen"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="ln" d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15" /></svg></button>
      </div>
    </div>
  );
}

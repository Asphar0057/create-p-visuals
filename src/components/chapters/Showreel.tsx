"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Player } from "../Player";
import { Arrow, Reg } from "../Art";
import { bySlug, media, tc } from "@/content/projects";
import reel from "@/content/showreel.json";

const films = [...new Set(reel.cues.flatMap((c) => c.slugs))];
const marks = reel.cues.slice(1).map((c) => c.t);
export function Showreel() {
  const [i, setI] = useState(0), seek = useRef<((t: number) => void) | null>(null);
  const onTime = useCallback((t: number) => { let k = 0; while (k + 1 < reel.cues.length && reel.cues[k + 1].t <= t + 0.02) k++; setI(k); }, []);
  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest?.("[data-play-reel]")) return;
      e.preventDefault(); document.querySelector(".gate")?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", "#showreel"); seek.current?.(0); document.getElementById("reel-player")?.focus({ preventScroll: true });
    };
    document.addEventListener("click", f); return () => document.removeEventListener("click", f);
  }, []);
  const cue = reel.cues[i];
  const open = (s: string) => { document.querySelectorAll<HTMLVideoElement>("video[data-player]").forEach((v) => v.pause()); window.dispatchEvent(new CustomEvent("open-project", { detail: s })); };
  return (
    <section id="showreel" className="reel" aria-labelledby="reel-h">
      <h2 id="reel-h" className="reel-h disp"><span>The</span> <span>Reel</span></h2>
      <div className="gate">
        <div className="gate-holes" aria-hidden="true" />
        <div className="gate-film">
          <div className="gate-top mono" aria-hidden="true"><span><i className="rec" />Create P</span><span>shot {i + 1} of {reel.cues.length}</span><span>{tc(reel.duration)}</span></div>
          <Player id="reel-player" src={media.video("showreel")} poster={media.poster("showreel")} label="Create P Visuals showreel" ratio={16 / 9} silent onTime={onTime} seekRef={seek} marks={marks} />
        </div>
        <div className="gate-holes" aria-hidden="true" />
        <Reg className="g1" /><Reg className="g2" />
      </div>
      <div className="cue">
        <div className="cue-now"><p className="mono">On screen now</p><p className="cue-t disp">{cue.slugs.length ? cue.slugs.map((s) => bySlug(s).title).join(" + ") : "Create P Visuals"}</p></div>
        <div className="cue-list"><p className="hand">every shot is from a finished film.<br />pick one to see it whole <Arrow v={2} /></p>
          <ul>{films.map((s) => <li key={s}><button type="button" className={cue.slugs.includes(s) ? "on" : ""} onClick={() => open(s)}>{bySlug(s).title}</button></li>)}</ul></div>
      </div>
    </section>
  );
}

import { Arrow, BBox, Keyframe, Reg } from "../Art";
import { Frame } from "../Frame";
import { person } from "@/content/site";
import wave from "@/content/waveform.json";

/* Which still each thumbnail is cut from lives in tools/thumbs.py */
const clips = ["rat-race", "ttt", "oude-haven", "camping-heroes", "spotify-pro", "sietse-teaser", "dark-truth", "utsav-day-4"];
export function Hero() {
  return (
    <section id="top" className="hero paper" aria-labelledby="hero-h">
      <div className="hero-stage">
        <span className="hero-sun" aria-hidden="true" />
        <img className="hero-lens" data-depth="-14" src="/art/lens.webp" alt="" width="900" height="900" />
        <h1 id="hero-h" className="hero-h" aria-label="I make frames move.">
          <span className="h-make" aria-hidden="true">I make</span>
          <span className="h-frames" aria-hidden="true"><span>Frames</span><BBox /></span>
        </h1>
        <div className="hero-man" data-depth="10">
          <img className="onion o-red" src="/photo/hero-red.webp" alt="" width="649" height="1124" />
          <img className="onion o-blue" src="/photo/hero-blue.webp" alt="" width="649" height="1124" />
          <img className="onion o-main" src="/photo/hero.webp" srcSet="/photo/hero-sm.webp 600w, /photo/hero.webp 915w" sizes="(max-width:860px) 68vw, 34vw" alt="Pranav Ramachandran, smiling, sleeves rolled up and a jacket over one arm, printed like a comic panel" width="915" height="1584" fetchPriority="high" />
        </div>
        <span className="h-front" aria-hidden="true">Frames</span>
        <span className="h-move" aria-hidden="true" data-depth="-6"><i>Move.</i><i>Move.</i><i>Move.</i><b>Move.</b></span>
        <div className="hero-id">
          <p className="hero-name">{person.name}</p>
          <p>{person.roles.map((r) => <span key={r}>{r}.<br /></span>)}</p>
        </div>
        <p className="hero-f f-a mono" aria-hidden="true">fr. 011</p><p className="hero-f f-b mono" aria-hidden="true">fr. 012</p><p className="hero-f f-c mono" aria-hidden="true">fr. 013</p>
        <p className="hero-note hand" aria-hidden="true">same guy,<br />three frames<Arrow v={1} /></p>
        <div className="hero-cta">
          <a href="#showreel" className="reel-btn" data-play-reel><img src="/art/reel.webp" alt="" width="900" height="900" /><span className="reel-tri" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M24 10L94 52L26 94Z" /><path d="M18 5L88 47L20 89Z" /></svg></span><span className="reel-lab">Play my showreel</span></a>
          <a href="#work" className="tag-btn">Explore the work</a>
        </div>
        <Keyframe className="hk k1" /><Keyframe className="hk k2" c="#F22B3D" /><Reg className="hreg r1" /><Reg className="hreg r2" />
      </div>
      <div className="htl" role="group" aria-label="Films on a timeline">
        <div className="htl-heads mono" aria-hidden="true"><span>V2</span><span>V1</span><span>A1</span></div>
        <div className="htl-body">
          <div className="htl-t" aria-hidden="true"><i style={{ left: "3%", width: "21%" }}>Create P Visuals</i><i className="alt" style={{ left: "46%", width: "16%" }}>every_frame</i><i style={{ left: "78%", width: "19%" }}>tells_a_story</i></div>
          <div className="htl-v">{clips.map((s, i) => <Frame key={s} slug={s} thumb label={false} eager={i < 5} className={`htl-c n${i}`} />)}</div>
          <svg className="htl-a" viewBox={`0 0 ${wave.length * 4} 40`} preserveAspectRatio="none" aria-hidden="true">{wave.map((w, i) => <rect key={i} x={i * 4} y={20 - w * 19} width="2.6" height={Math.max(1.5, w * 38)} />)}</svg>
          <span className="htl-play" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

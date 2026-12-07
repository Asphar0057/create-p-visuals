import { Arrow, Burst, Razor, Scribble, Tape, Torn } from "../Art";
import { Frame } from "../Frame";
import { metrics } from "@/content/site";
import { media } from "@/content/projects";

const boards = [
  { k: "Hook", t: "0:00", big: "WAIT.", n: "The first line is on screen before the first breath is finished." },
  { k: "Hold", t: "0:07", big: "here's why", n: "A new picture whenever the thought changes, so there's always a reason to stay." },
  { k: "Land", t: "0:24", big: "THAT.", n: "Everything drops away. One word, one face, one thing to remember." },
];
export function Storyrise() {
  const [a, b] = metrics.storyrise;
  return (
    <section id="storyrise" className="sto" aria-labelledby="sto-h">
      <Torn v={1} fill="#F22B3D" />
      <div className="sto-head"><h2 id="sto-h" className="sto-h disp">Storyrise<span>The art of keeping attention</span></h2>
        <p>A creator-led agency, run by an influencer with around a million followers. Pranav edited talking-to-camera films for it: one person, one lens, and a thumb that&rsquo;s always about to move on.</p></div>
      <div className="sto-stats">
        <p className="st st-a"><b className="disp">{a.value}</b><span>{a.label}</span></p>
        <p className="st st-b"><Burst /><b className="disp">{b.value}</b><span>{b.label}</span></p>
        <Razor className="sto-razor" />
      </div>
      <div className="boards">
        <p className="hand boards-t">anatomy of a talking head <Arrow v={2} /></p>
        {boards.map((x, i) => (
          <figure key={x.k} className={`board b${i}`}><Tape />
            <div className="board-f" aria-hidden="true"><span className="mono">{x.t}</span>
              <svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMax slice"><path d="M24 330C24 240 62 232 74 220V196H108V220C120 232 160 240 160 330Z" className="bd-b" /><path d="M54 140C54 92 128 92 128 140C128 186 112 206 91 206S54 186 54 140Z" className="bd-h" /><path d="M50 142C44 84 80 78 94 82C130 78 142 106 132 146C126 122 118 116 100 118C76 120 58 118 50 142Z" className="bd-k" /></svg>
              <b className="disp">{x.big}</b><i /></div>
            <figcaption><strong>{x.k}</strong>{x.n}</figcaption></figure>
        ))}
      </div>
      <div className="brk">
        <div className="brk-f"><Frame slug="dark-truth" still={1} /><Tape className="t1" /><Tape className="t2" />
          <span className="pin pa" aria-hidden="true">1</span><span className="pin pb" aria-hidden="true">2</span><span className="pin pc" aria-hidden="true">3</span></div>
        <div className="brk-t"><h3 className="disp">One frame, taken apart</h3>
          <ol><li><b>Type as a wall.</b> One word fills the frame, so you&rsquo;ve read it before you&rsquo;ve decided to.</li><li><b>Depth.</b> The figure stands in front of the letters. The word becomes a place.</li><li><b>One bright thing.</b> The blue flame is the only saturated colour in the shot, so the eye goes straight to it.</li></ol>
          <p className="small">This frame is from Pranav&rsquo;s own test edit, not a Storyrise film. The storyboards above are illustrations.</p></div>
        <div className="brk-s" aria-hidden="true">{[3, 4, 6, 8].map((n) => <img key={n} src={media.still("dark-truth", n)} alt="" loading="lazy" width="960" height="540" />)}</div>
      </div>
      <div className="sto-did"><h3 className="hand">what that takes <Scribble /></h3><ul><li>Scripting and ideation with clients and the creative director</li><li>Pacing and visual tone</li><li>Animated typography and transitions</li><li>Motion graphics in After Effects</li><li>Brand storytelling for influencer-led campaigns</li></ul></div>
    </section>
  );
}

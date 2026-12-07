import { Frame } from "../Frame";
import { Arrow } from "../Art";
import { media } from "@/content/projects";

const cast: [number, string][] = [[2, "De DIY man"], [3, "De Tokkie"], [4, "Het ANWB Couple"], [5, "De Glaming Queen"], [6, "De Zuurpruim"]];
export function Flamingles() {
  return (
    <section id="flamingles" className="fla" aria-labelledby="fla-h">
      <div className="fla-wall">
        <h2 id="fla-h" className="fla-h disp"><span>Built</span><span>for the</span><span>feed</span></h2>
        <div className="fla-copy"><p className="fla-brand">Flamingles <small>Social advertising campaign, 2026</small></p><p>A Dutch brand that makes games to bring people closer together. The campaign was for Camping Bingo, a game about the people you only ever meet on a campsite.</p><p><strong>Pranav handled the post-production:</strong> the cut, the timing of each joke, the freeze-frames, the name cards and the end frames.</p></div>
        <Frame slug="camping-heroes" className="poster po-a"><span className="poster-l">Meet the camping heroes</span></Frame>
        <Frame slug="camping-countdown" className="poster po-b"><span className="poster-l">The countdown</span></Frame>
        <p className="fla-n hand" aria-hidden="true">post no bills<br />(post these)<Arrow v={1} /></p>
      </div>
      <div className="fla-cast"><h3 className="disp">The cast</h3>
        <ul>{cast.map(([n, t], i) => <li key={n} className={`c${i}`}><img src={media.still("camping-heroes", n)} alt={`Freeze-frame character card from the film: ${t}`} loading="lazy" width="640" height="1138" /></li>)}</ul>
        <p>One gag, five times. The repeat is what makes it work: by the third freeze-frame you&rsquo;re waiting for the name.</p></div>
      <div className="fla-run" aria-hidden="true">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <img key={n} src={media.still("camping-countdown", n)} alt="" loading="lazy" width="640" height="1138" />)}</div>
    </section>
  );
}

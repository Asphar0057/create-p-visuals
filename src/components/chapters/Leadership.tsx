import { Clapper, Scribble, Tape } from "../Art";
export function Leadership() {
  return (
    <section id="lead" className="lead" aria-labelledby="lead-h">
      <div className="lead-sheet paper"><Tape className="t1" /><Tape className="t2" />
        <header><h2 id="lead-h" className="disp">Call sheet</h2><p className="mono">Video editing head, freelance<br />Adventure-fashion startup</p></header>
        <p className="lead-big"><b className="disp">5&#8211;8</b><span>reels and video assets, every month</span></p>
        <dl><div><dt>Story</dt><dd>Led the video storytelling for Instagram and other social platforms.</dd></div><div><dt>Team</dt><dd>Mentored a junior editor.</dd></div><div><dt>Brand</dt><dd>Kept the creative output consistent and on-brand.</dd></div><div><dt>Floor</dt><dd>Managed workflows across teams and made production more efficient.</dd></div></dl>
        <p className="lead-n hand">one look,<br />many hands <Scribble /></p>
      </div>
      <Clapper className="lead-clap" />
    </section>
  );
}

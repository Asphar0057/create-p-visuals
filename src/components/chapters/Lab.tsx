import { Frame } from "../Frame";
import { Arrow, FilmStrip } from "../Art";
import { media } from "@/content/projects";
import { person } from "@/content/site";

export function Lab() {
  const { studio, personal } = person.instagram;
  return (
    <section id="lab" className="lab" aria-labelledby="lab-h">
      <span className="lab-splat" aria-hidden="true" />
      <h2 id="lab-h" className="lab-h disp"><span data-t="The">The</span> <span data-t="Lab">Lab</span></h2>
      <p className="lab-in">No client and no brief. These are the films Pranav makes to find out what happens.</p>
      <Frame slug="ttt" still={7} className="lab-hero"><span className="lab-cap"><b className="disp">TTT</b><span>Tales of Teenage Tribulations. A Create P Visual production, shot by Tawheed Ali.</span></span></Frame>
      <FilmStrip className="lab-strip" frames={[1, 2, 4, 5, 6, 7, 9, 10, 1, 2, 4, 5].map((n) => media.still("ttt", n))} />
      <div className="lab-wall">
        <Frame slug="not-your-average" still={7} className="lw a"><span>I&rsquo;m Not Your Average</span></Frame>
        <Frame slug="rat-race" still={6} className="lw b"><span>Rat Race, a short film</span></Frame>
        <Frame slug="ad-lib" className="lw c"><span>Ad Lib</span></Frame>
        <Frame slug="spotify-pro" still={4} className="lw d"><span>Spotify Pro, a concept ad</span></Frame>
        <img className="lab-me" src="/photo/vest-pink.webp" alt="" width="704" height="924" loading="lazy" />
        <p className="lab-n hand" aria-hidden="true">what if it<br />was all type?<Arrow v={1} /></p>
      </div>
      <div className="lab-ig"><p>More edits live here:</p><a href={studio.url} target="_blank" rel="noopener noreferrer"><b className="disp">{studio.handle}</b><small>the editing page</small></a><a href={personal.url} target="_blank" rel="noopener noreferrer"><b className="disp">{personal.handle}</b><small>the personal page</small></a></div>
    </section>
  );
}

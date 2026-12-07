import { Arrow, Football, Headphones, Pencil, Tape } from "../Art";
import { experience, person } from "@/content/site";

export function About() {
  const edu = experience.filter((e) => e.track === "education").reverse();
  return (
    <section id="about" className="about" aria-labelledby="about-h">
      <div className="mat" aria-hidden="true">{[0, 5, 10, 15, 20, 25].map((n) => <span key={n} className="mono">{n}</span>)}</div>
      <div className="book">
        <div className="page page-l paper">
          <h2 id="about-h" className="about-h"><span className="hand">the editor</span> <span className="disp">behind<br />the frames.</span></h2>
          <div className="about-intro">
            <p><strong>I&rsquo;m {person.name.split(" ")[0]}.</strong> I cut films, animate type and build motion graphics for brands, creators and festivals.</p>
            <p>I also study marketing, which means I spend half my day on how a frame looks and the other half on why someone would stay to see the next one.</p>
          </div>
          <img className="about-ghost" src="/photo/jacket-blue.webp" alt="" width="511" height="1024" loading="lazy" />
          <img className="about-man" src="/photo/jacket.webp" alt="Pranav in a dark blazer and glasses, looking off to the side" width="651" height="1274" loading="lazy" />
          <p className="about-n1 hand" aria-hidden="true">thinking about<br />the next cut<Arrow v={0} /></p>
        </div>
        <div className="page page-r paper">
          <blockquote className="about-q"><p>Editing isn&rsquo;t just about cutting clips together. It&rsquo;s about deciding <mark>what the audience feels</mark>, when they feel it, and what stays with them after the screen goes dark.</p></blockquote>
          <div className="about-cols">
            <div><h3>What I make</h3><ul className="about-list"><li>Motion graphics</li><li>Social and brand films</li><li>Talking-head edits</li><li>Mini-documentaries</li><li>Podcasts and teasers</li><li>Event recaps</li></ul></div>
            <div><h3>Where I study</h3><ul className="about-edu">{edu.map((e) => <li key={e.org}><strong>{e.org}</strong><span>{e.role}</span><time className="mono">{e.start.slice(0, 4) === e.end.slice(0, 4) ? e.start.slice(0, 4) : `${e.start.slice(0, 4)} to ${e.end.slice(0, 4)}`}</time></li>)}</ul></div>
          </div>
          <div className="about-life">
            <figure className="about-d"><Headphones /><figcaption className="hand">11 years of dance.<br />good for timing</figcaption></figure>
            <figure className="about-d"><Football /><figcaption className="hand">captain, college<br />football team</figcaption></figure>
          </div>
        </div>
        <span className="stitch" aria-hidden="true" />
        <figure className="pola p1"><Tape /><img src="/photo/pola-smile.webp" alt="Pranav laughing on the lawn at Manipal" width="620" height="620" loading="lazy" /><figcaption className="hand">Manipal</figcaption></figure>
        <figure className="pola p2"><Tape /><img src="/photo/pola-vest.webp" alt="Pranav in a high-visibility vest in front of a red wall" width="620" height="620" loading="lazy" /><figcaption className="hand">work wear</figcaption></figure>
        <a className="sd" href={person.resume} download>
          <span className="sd-body"><span className="sd-label"><img src="/photo/suit-ink.webp" alt="" width="930" height="924" loading="lazy" /><b>Resume</b><small className="mono">PDF, 1 page</small></span><span className="sd-go">Download</span></span>
        </a>
        <Pencil className="about-pencil" />
      </div>
    </section>
  );
}

import { Frame } from "../Frame";
import { Mic, Reg } from "../Art";
import { media } from "@/content/projects";
import { metrics } from "@/content/site";
import wave from "@/content/waveform.json";

export function UrbanBasic() {
  return (
    <section id="urban-basic" className="urb" aria-labelledby="urb-h">
      <header className="urb-mast"><p className="mono">Utrecht / April 2025 to July 2026</p><h2 id="urb-h" className="disp">Urban Basic</h2><p className="urb-sub">Beyond the ordinary</p></header>
      <div className="urb-lead"><p>Urban Basic is a knowledge and community platform for urban sports in the Netherlands. Pranav arrived as an intern, wrote the content strategy, and stayed for more than a year to make it.</p>
        <ul>{metrics.urbanBasic.map((m) => <li key={m.label}><b className="disp">{m.value}</b>{m.label}</li>)}</ul></div>
      <div className="urb-doc">
        <Frame slug="oude-haven" className="urb-poster"><span className="urb-bill"><b className="disp">Oude<br />Haven</b><i>A mini-documentary from Hilversum</i></span></Frame>
        <div className="urb-doc-t"><h3 className="disp">The documentary</h3><p>Interviews first, argument second. Riders explain what the skatepark means to them while the pictures show what it needs.</p>
          <div className="urb-st">{[2, 5, 6, 7].map((n) => <img key={n} src={media.still("oude-haven", n)} alt="" loading="lazy" width="960" height="540" />)}</div></div>
      </div>
      <div className="urb-pod"><Mic className="urb-mic" />
        <div className="urb-pod-t"><h3 className="disp">The podcast</h3><p>Fourteen episodes, plus teasers that find the one line worth stopping for.</p></div>
        <Frame slug="sietse-teaser" still={3} className="urb-pod-f" />
        <svg className="urb-wave" viewBox={`0 0 ${wave.length * 8} 120`} preserveAspectRatio="none" role="img" aria-label="Audio waveform of the Sietse teaser">{wave.map((w, i) => <rect key={i} x={i * 8} y={60 - w * 58} width="5" height={Math.max(3, w * 116)} className={i > 44 && i < 62 ? "hot" : ""} />)}</svg>
        <p className="urb-cap mono">The teaser&rsquo;s real waveform, 53 s</p></div>
      <div className="urb-end"><Reg /><p className="disp">One strategy, then every format it needed.</p><p>Organic clips, promos, event recaps, long conversations and a film aimed at a municipality. The same message, recut for wherever people were going to meet it.</p></div>
    </section>
  );
}

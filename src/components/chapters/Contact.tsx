"use client";
import { useState } from "react";
import { person } from "@/content/site";
import { Arrow, Burst, Camera, Reg, Tape, Torn, Wordmark } from "../Art";

function CopyEmail() {
  const [s, setS] = useState<"" | "ok" | "no">("");
  const copy = async () => { try { await navigator.clipboard.writeText(person.email); setS("ok"); } catch { setS("no"); } setTimeout(() => setS(""), 2600); };
  return <button type="button" className="copy" onClick={copy}><span aria-live="polite">{s === "ok" ? "Copied" : s === "no" ? "Couldn't copy, select it above" : "Copy email"}</span></button>;
}
export function Contact() {
  const brief = `mailto:${person.email}?subject=${encodeURIComponent("Let's make something move")}&body=${encodeURIComponent("Hi Pranav,\n\nWhat we're making:\nWhere it will live:\nWhen we need it:\nFootage we already have:\n\n")}`;
  return (
    <section id="contact" className="con paper" aria-labelledby="con-h">
      <Torn v={3} fill="#F0EBDD" />
      <span className="con-ht" aria-hidden="true" />
      <h2 id="con-h" className="con-h disp" aria-label="Let's make something move."><span aria-hidden="true">Let&rsquo;s make</span><span aria-hidden="true">something</span><span aria-hidden="true" className="mv">move.</span></h2>
      <div className="con-man"><Burst className="con-burst" /><img src="/photo/vest.webp" alt="Pranav in a high-visibility vest, ready to get to work" width="849" height="1124" loading="lazy" /></div>
      <div className="con-note"><Tape />
        <p className="hand">Good stories deserve better frames.</p>
        <p>Got footage, a campaign, or half an idea? Send it over.</p>
        <a className="con-mail" href={`mailto:${person.email}`}>{person.email}</a>
        <div className="con-act"><a className="tag-btn" href={brief}>Start a project</a><CopyEmail /></div>
        <p className="small">&ldquo;Start a project&rdquo; opens a short brief in your own mail app.</p>
      </div>
      <ul className="con-links">
        <li><a href={person.instagram.studio.url} target="_blank" rel="noopener noreferrer">{person.instagram.studio.handle}<small>Instagram, editing</small></a></li>
        <li><a href={person.instagram.personal.url} target="_blank" rel="noopener noreferrer">{person.instagram.personal.handle}<small>Instagram, personal</small></a></li>
        <li><a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<small>pranavramachandran</small></a></li>
        <li><a href={person.resume} download>Resume<small>PDF, 1 page</small></a></li>
      </ul>
      <Camera className="con-cam" /><Reg className="con-reg" /><p className="con-n hand" aria-hidden="true">rolling<Arrow v={1} /></p>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="foot">
      <div className="credits"><dl><div><dt>Edited by</dt><dd>{person.name}</dd></div><div><dt>Cut in</dt><dd>Premiere Pro</dd></div><div><dt>Moved in</dt><dd>After Effects</dd></div><div><dt>Films made in</dt><dd>India and the Netherlands</dd></div><div><dt>Now playing in</dt><dd>{person.location}</dd></div></dl></div>
      <Wordmark className="foot-mark" ghost="#F33A9E" />
      <p className="foot-l"><span>Client names and footage belong to their owners.</span><a href="#top">Rewind to the start</a></p>
    </footer>
  );
}

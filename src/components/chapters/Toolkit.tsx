"use client";
import { useState } from "react";
import { BezierCurve, Torn } from "../Art";
import { toolkit } from "@/content/site";
import { bySlug, media } from "@/content/projects";

export function Toolkit() {
  const [on, setOn] = useState(3);
  return (
    <section id="toolkit" className="kit paper" aria-labelledby="kit-h">
      <Torn v={2} fill="#F0EBDD" />
      <div className="kit-head"><h2 id="kit-h" className="disp">What&rsquo;s in<br />a frame</h2><p>Pull one of Pranav&rsquo;s frames apart and you get five layers. Pick one to see what it does.</p></div>
      <div className="kit-x">
        <div className="kit-iso" aria-hidden="true">
          {toolkit.map((t, i) => (
            <div key={t.id} className={`pl pl-${t.id} ${on === i ? "on" : ""}`} style={{ "--i": i } as React.CSSProperties} onClick={() => setOn(i)} onPointerEnter={() => setOn(i)}>
              {i === 0 && <span className="sb"><i /><i /><i /><i /><i /><i /></span>}
              {i === 1 && <span className="cuts">{[2, 4, 6].map((n) => <img key={n} src={media.still("ttt", n)} alt="" width="1280" height="720" loading="lazy" />)}<b /></span>}
              {i === 2 && <span className="ty disp">Move</span>}
              {i === 3 && <BezierCurve />}
              {i === 4 && <img className="wh" src="/art/wheel.webp" width="760" height="760" alt="" loading="lazy" />}
            </div>
          ))}
        </div>
        <ul className="kit-list">
          {toolkit.map((t, i) => (
            <li key={t.id} className={on === i ? "on" : ""}>
              <button type="button" aria-expanded={on === i} aria-controls={`kit-${t.id}`} onClick={() => setOn(i)}><b className="disp">{t.name}</b><small className="mono">{t.tag}</small></button>
              <div id={`kit-${t.id}`} className="kit-d" hidden={on !== i}><p>{t.text}</p><a href={`/work/${t.project}/`}>See it in {bySlug(t.project).title}</a></div>
            </li>
          )).reverse()}
        </ul>
      </div>
      <p className="kit-foot"><span className="hand">also on the desk:</span> SPSS, Excel, consumer psychology (NPTEL, IIT Guwahati) and design thinking (UVA, Coursera).</p>
    </section>
  );
}

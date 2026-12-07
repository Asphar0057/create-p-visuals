"use client";
import { useMemo, useState } from "react";
import { Frame } from "../Frame";
import { Torn } from "../Art";
import { categories, isPortrait, projects } from "@/content/projects";
import type { Category, Project } from "@/content/types";

type Tab = "Selected" | Category;
const tabs: Tab[] = ["Selected", ...categories];
const pick = (t: Tab) => (t === "Selected" ? projects.filter((p) => p.featured) : projects.filter((p) => p.category === t));
/** Lays any set of films out as editorial rows, mixing tall and wide frames. */
function compose(list: Project[]) {
  const tall = list.filter(isPortrait), wide = list.filter((p) => !isPortrait(p)), rows: { k: string; items: Project[] }[] = [];
  for (let n = 0; tall.length || wide.length; n++) {
    let items: Project[];
    if (!tall.length) items = wide.splice(0, 2);
    else if (!wide.length) items = tall.splice(0, 3);
    else if (n % 3 === 0) items = [wide.shift()!, tall.shift()!];
    else if (n % 3 === 1) items = [tall.shift()!, wide.shift()!];
    else items = wide.splice(0, 2);
    rows.push({ k: items.map((p) => (isPortrait(p) ? "P" : "L")).join(""), items });
  }
  return rows;
}
export function Archive() {
  const [tab, setTab] = useState<Tab>("Selected");
  const list = useMemo(() => pick(tab), [tab]), rows = useMemo(() => compose(list), [list]);
  let n = 0;
  return (
    <section id="work" className="arc" aria-labelledby="arc-h">
      <Torn v={0} fill="#F8DD24" />
      <div className="arc-head"><h2 id="arc-h" className="arc-h disp"><span>Frame</span><span>Archives</span></h2><p className="arc-in">{projects.length} finished films, kept in the same folders Pranav keeps them in. Each one opens in full.</p></div>
      <div className="tabs" role="group" aria-label="Filter films by folder">
        {tabs.map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}><span>{t}</span><small className="mono">{pick(t).length}</small></button>)}
      </div>
      <div className="arc-desk">
        <p className="sr" aria-live="polite">{list.length} films shown in {tab}</p>
        <div key={tab} className="arc-rows">
          {rows.map((r, ri) => (
            <div key={ri} className={`arc-row row-${r.k} v${ri % 3}`}>
              {r.items.map((p) => { n++; return (
                <Frame key={p.slug} slug={p.slug} className={`arc-i s${n % 4} ${isPortrait(p) ? "tall" : p.width === p.height ? "sq" : "wide"}`}>
                  <span className="arc-n disp" aria-hidden="true">{String(n).padStart(2, "0")}</span>
                  <span className="arc-l"><b>{p.title}</b><em>{p.logline}</em><small className="mono">{p.client} / {p.format} / {p.year}</small></span>
                </Frame>); })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

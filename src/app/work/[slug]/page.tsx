import type { Metadata } from "next";
import { Nav } from "@/components/Nav"; import { Player } from "@/components/Player"; import { Frame } from "@/components/Frame"; import { Footer } from "@/components/chapters/Contact";
import { Reg, Scribble, Tape, Torn } from "@/components/Art";
import { bySlug, isPortrait, media, projects } from "@/content/projects";
import { siteUrl } from "@/content/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = bySlug((await params).slug), t = `${p.title}, ${p.format}`;
  return { title: t, description: p.description, alternates: { canonical: `/work/${p.slug}/` }, openGraph: { title: `${t} | Create P Visuals`, description: p.description, url: `/work/${p.slug}/`, type: "website", images: [{ url: `/media/poster/${p.slug}.webp`, alt: `Still from ${p.title}` }] } };
}
const kind = { client: "Client work", campus: "Campus and festival", personal: "Personal work" };
export default async function Work({ params }: P) {
  const p = bySlug((await params).slug), tall = isPortrait(p), i = projects.indexOf(p);
  const related = [...projects.filter((x) => x !== p && x.client === p.client), ...projects.slice(i + 1), ...projects.slice(0, i)].filter((x, k, a) => a.indexOf(x) === k).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "VideoObject", name: p.title, description: p.description, thumbnailUrl: `${siteUrl}/media/poster/${p.slug}.webp`, uploadDate: `${p.year}-12-31`, duration: `PT${p.duration}S`, creator: { "@type": "Person", name: "Pranav Ramachandran" } };
  return (
    <>
      <Nav />
      <main id="main" className={`case case-${p.category.toLowerCase()} ${tall ? "is-tall" : ""}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <header className="case-h"><p className="mono"><a href="/#work">Frame Archives</a> / {p.category} / {kind[p.kind]}</p><h1 className="disp">{p.title}</h1><p className="hand">{p.logline}</p></header>
        <div className="case-film"><Player src={media.video(p.slug)} poster={media.poster(p.slug)} label={p.title} ratio={p.width / p.height} /><Reg className="g1" /></div>
        <div className="case-b">
          <Torn v={(i % 4) as 0 | 1 | 2 | 3} fill="#F0EBDD" />
          <div className="case-t"><p className="case-d">{p.description}</p>{p.note && <p className="small">{p.note}</p>}
            <dl className="facts"><div><dt>Client</dt><dd>{p.client}</dd></div><div><dt>Role</dt><dd>{p.role}</dd></div><div><dt>Format</dt><dd>{p.format}, {Math.floor(p.duration / 60)}:{String(p.duration % 60).padStart(2, "0")}</dd></div><div><dt>Year</dt><dd>{p.year}</dd></div>{p.credits && <div><dt>With</dt><dd>{p.credits}</dd></div>}</dl></div>
          <aside className="case-k"><Tape /><h2 className="hand">what to watch for <Scribble /></h2><ul>{p.techniques.map((t) => <li key={t}>{t}</li>)}</ul></aside>
          <div className="case-s" style={{ "--c": p.height >= p.width ? (p.stills === 8 ? 4 : p.stills) : 3, "--s": p.height >= p.width ? 1 : p.stills % 3 === 0 ? 1 : 4 - (p.stills % 3), "--m": p.stills % 2 ? 2 : 1 } as React.CSSProperties}>{Array.from({ length: p.stills }, (_, k) => <img key={k} src={media.still(p.slug, k + 1)} alt={`Still ${k + 1} from ${p.title}`} loading="lazy" width={p.width} height={p.height} />)}</div>
          <section className="case-n" aria-label="More films"><h2 className="disp">Next reel</h2><div>{related.map((r) => <Frame key={r.slug} slug={r.slug}><span>{r.title}</span></Frame>)}</div></section>
        </div>
      </main>
      <Footer />
    </>
  );
}

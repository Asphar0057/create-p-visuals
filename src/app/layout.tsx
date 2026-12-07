import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { person, siteUrl } from "@/content/site";
import "@/styles/base.css"; import "@/styles/a.css"; import "@/styles/b.css"; import "@/styles/c.css";

const disp = localFont({ src: "../../public/fonts/anybody-latin-standard-normal.woff2", variable: "--f-disp", weight: "100 900", declarations: [{ prop: "font-stretch", value: "50% 150%" }], display: "swap", fallback: ["Impact", "sans-serif"] });
const body = localFont({ src: "../../public/fonts/bricolage-grotesque-latin-wdth-normal.woff2", variable: "--f-body", weight: "200 800", declarations: [{ prop: "font-stretch", value: "75% 100%" }], display: "swap", fallback: ["Georgia", "sans-serif"] });
const hand = localFont({ src: "../../public/fonts/covered-by-your-grace-latin-400-normal.woff2", variable: "--f-hand", display: "swap", preload: false });
const mono = localFont({ src: "../../public/fonts/martian-mono-latin-wdth-normal.woff2", variable: "--f-mono", display: "swap", preload: false });

const title = "Pranav Ramachandran — Video Editor & Motion Graphics Artist | Create P Visuals";
const description = "Films, motion graphics and social campaigns by Pranav Ramachandran. Watch the showreel and 17 finished projects for brands, creators and festivals.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: title, template: "%s | Create P Visuals" }, description, alternates: { canonical: "/" },
  authors: [{ name: person.name }],
  openGraph: { title, description, url: "/", siteName: "Create P Visuals", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "I make frames move. Pranav Ramachandran, Create P Visuals" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#F0EBDD", width: "device-width", initialScale: 1 };

const boot = `(function(){var h=document.documentElement;h.classList.add('js');if(location.pathname==='/'&&!location.hash)h.classList.add('cv');try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r&&!localStorage.getItem('cp-intro')&&location.pathname==='/'&&!location.hash){h.classList.add('intro-on');localStorage.setItem('cp-intro','1')}}catch(e){}})()`;
const ld = { "@context": "https://schema.org", "@type": "Person", name: person.name, jobTitle: "Video Editor and Motion Graphics Artist", url: siteUrl, image: `${siteUrl}/og.jpg`, email: `mailto:${person.email}`, address: { "@type": "PostalAddress", addressLocality: "Gent", addressCountry: "BE" }, brand: { "@type": "Brand", name: "Create P Visuals" }, sameAs: [person.linkedin, person.instagram.studio.url, person.instagram.personal.url] };

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${disp.variable} ${body.variable} ${hand.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}

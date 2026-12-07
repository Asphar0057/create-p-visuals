"use client";
import { useEffect } from "react";

/** Scroll choreography. Each chapter gets its own move. Nothing is pinned, the page stays readable
    without this file, and reduced-motion visitors never load it. */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let kill = () => {}, dead = false, started = false;
    const wake = ["scroll", "pointermove", "pointerdown", "keydown"] as const;
    // Everything here happens below the first screen, so it loads with the first sign of life rather than with the page.
    const begin = async () => {
      if (started) return; started = true; wake.forEach((e) => removeEventListener(e, begin));
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const st = (trigger: string, start = "top 72%") => ({ trigger, start, once: true });
      const sc = (trigger: string, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: 0.5 });
      const snap = "steps(5)", over = "back.out(1.9)";
      const ctx = gsap.context(() => {
        const wide = innerWidth > 860;
        // 01 hero: the onion skins slide apart as you leave
        gsap.to(".o-red", { xPercent: wide ? -26 : -14, ease: "none", scrollTrigger: sc(".hero", "top top") });
        gsap.to(".o-blue", { xPercent: wide ? 26 : 14, ease: "none", scrollTrigger: sc(".hero", "top top") });
        gsap.to(".h-move", { xPercent: 9, ease: "none", scrollTrigger: sc(".hero", "top top") });
        gsap.to(".hero-lens", { rotation: 70, ease: "none", scrollTrigger: sc(".hero", "top top") });
        gsap.to(".reel-btn img", { rotation: 200, ease: "none", scrollTrigger: sc(".hero", "top top") });
        gsap.to(".htl-play", { left: "96%", ease: "none", scrollTrigger: sc(".hero", "top top", "bottom 30%") });
        // 02 notebook opens on its spine, then the loose bits drop in
        if (wide) gsap.from(".page-l", { rotationY: 70, transformOrigin: "100% 50%", duration: 0.9, ease: "power3.out", scrollTrigger: st(".book") });
        gsap.from(".about-man, .about-ghost", { yPercent: 14, opacity: 0, duration: 0.5, delay: wide ? 0.5 : 0, ease: snap, stagger: 0.12, scrollTrigger: st(".book") });
        gsap.from(".pola, .sd", { y: -90, rotation: (i: number) => [-30, 26, 18][i], opacity: 0, duration: 0.55, stagger: 0.14, delay: wide ? 0.6 : 0, ease: over, scrollTrigger: st(wide ? ".book" : ".page-r") });
        // 03 the gate widens from a slit
        gsap.fromTo(".gate", { clipPath: "inset(0% 24% 0% 24%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: sc(".gate", "top 95%", "top 35%") });
        gsap.from(".reel-h span", { xPercent: (i: number) => (i ? 40 : -40), ease: "none", scrollTrigger: sc(".reel", "top bottom", "top 10%") });
        // 04 title stretches like a keyframed width
        gsap.from(".arc-h span", { fontStretch: "50%", duration: 0.8, stagger: 0.12, ease: "elastic.out(1,.55)", scrollTrigger: st(".arc-head") });
        gsap.utils.toArray<HTMLElement>(".arc-row").forEach((r) => gsap.from(r.children, { y: 70, rotation: (i: number) => (i % 2 ? 5 : -5), duration: 0.45, stagger: 0.1, ease: "steps(6)", scrollTrigger: { trigger: r, start: "top 88%", once: true } }));
        // 05 impact
        gsap.from(".st b", { scale: 2.1, opacity: 0, duration: 0.32, stagger: 0.22, ease: "power4.in", scrollTrigger: st(".sto-stats") });
        gsap.from(".sto-stats .st-b svg", { scale: 0, rotation: -50, transformOrigin: "50% 50%", duration: 0.5, delay: 0.42, ease: over, scrollTrigger: st(".sto-stats") });
        gsap.from(".board", { y: 120, rotation: 0, duration: 0.6, stagger: 0.12, ease: over, scrollTrigger: st(".boards", "top 80%") });
        gsap.from(".pin", { scale: 0, duration: 0.35, stagger: 0.18, ease: over, scrollTrigger: st(".brk") });
        // 06 posters get pasted from the top down
        gsap.from(".poster", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, stagger: 0.25, ease: "steps(9)", scrollTrigger: st(".fla-wall", "top 60%") });
        gsap.from(".fla-cast li", { xPercent: -60, rotation: -8, opacity: 0, duration: 0.4, stagger: 0.11, ease: snap, scrollTrigger: st(".fla-cast") });
        gsap.fromTo(".fla-run", { xPercent: 0 }, { xPercent: wide ? -18 : -45, ease: "none", scrollTrigger: sc(".fla-run") });
        // 07 magazine: halves slide past each other, the waveform wipes on
        gsap.from(".urb-mast h2", { xPercent: -12, ease: "none", scrollTrigger: sc(".urb-mast", "top bottom", "top 15%") });
        if (wide) gsap.from(".urb-poster", { yPercent: 12, ease: "none", scrollTrigger: sc(".urb-doc", "top bottom", "top 20%") });
        gsap.from(".urb-wave", { clipPath: "inset(0% 100% 0% 0%)", duration: 1.4, ease: "steps(40)", scrollTrigger: st(".urb-wave", "top 90%") });
        // 08 clap
        gsap.from(".lead-sheet", { rotation: 7, y: 90, duration: 0.6, ease: "power3.out", scrollTrigger: st(".lead") });
        gsap.fromTo(".lead-clap .clap-arm", { rotation: -28 }, { rotation: 0, duration: 0.28, delay: 0.5, ease: "power4.in", scrollTrigger: st(".lead", "top 50%") });
        // 09 plates snap into register
        gsap.fromTo(".lab-h span", { "--o": "0.3em" }, { "--o": "0.035em", duration: 0.9, ease: "steps(7)", scrollTrigger: st(".lab") });
        gsap.fromTo(".strip-in", { xPercent: 4 }, { xPercent: -26, ease: "none", scrollTrigger: sc(".lab-strip") });
        gsap.utils.toArray<HTMLElement>(".lw").forEach((e, i) => gsap.from(e, { y: 60 + i * 24, ease: "none", scrollTrigger: { trigger: ".lab-wall", start: "top bottom", end: "top 25%", scrub: 0.5 } }));
        // 10 exploded view
        gsap.fromTo(".kit-iso", { "--gap": 0.12 }, { "--gap": 1, ease: "none", scrollTrigger: sc(".kit-iso", "top 85%", "top 22%") });
        // 12 splash page
        gsap.from(".con-h .mv", { fontStretch: "50%", duration: 1, ease: "elastic.out(1,.5)", scrollTrigger: st(".con", "top 45%") });
        gsap.from(".con-burst", { scale: 0.2, rotation: -60, duration: 0.7, ease: over, scrollTrigger: st(".con-man", "top 75%") });
        gsap.from(".con-note", { rotation: -9, y: 80, duration: 0.55, ease: over, scrollTrigger: st(".con-note", "top 90%") });
        // pencil and ink lines draw on
        gsap.utils.toArray<SVGPathElement>(".draw").forEach((p) => gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "steps(8)", clearProps: "strokeDasharray,strokeDashoffset", scrollTrigger: { trigger: p.closest("svg"), start: "top 88%", once: true } }));
      });
      const stage = document.querySelector<HTMLElement>(".hero");
      const move = (e: PointerEvent) => { if (scrollY > innerHeight) return; const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; stage?.querySelectorAll<HTMLElement>("[data-depth]").forEach((n) => { const d = +n.dataset.depth!; n.style.translate = `${(x * d).toFixed(1)}px ${(y * d * 0.6).toFixed(1)}px`; }); };
      if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", move, { passive: true });
      // A refresh cancels native smooth scrolling, so only measure again once the page has been still for a moment.
      let t = 0, dirty = false;
      const settle = () => { clearTimeout(t); if (dirty) t = window.setTimeout(() => { dirty = false; ScrollTrigger.refresh(); }, 350); };
      const ro = new ResizeObserver(() => { dirty = true; settle(); }); ro.observe(document.body);
      addEventListener("scroll", settle, { passive: true });
      kill = () => { ctx.revert(); ro.disconnect(); clearTimeout(t); removeEventListener("scroll", settle); removeEventListener("pointermove", move); };
    };
    wake.forEach((e) => addEventListener(e, begin, { passive: true }));
    if (scrollY > 0) begin();
    return () => { dead = true; wake.forEach((e) => removeEventListener(e, begin)); kill(); };
  }, []);
  return null;
}

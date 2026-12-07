import type { CSSProperties, ReactNode } from "react";
import paths from "@/art/paths.json";

/* The illustration system. Every object is printed twice: a colour plate, then an ink line plate
   that never quite lands on top of it. Shade shapes are filled with a real dot screen. */
type Shape = { d: string; f?: string; s?: boolean | number; line?: boolean };
type ArtProps = { className?: string; style?: CSSProperties };
const C = { red: "#F22B3D", blue: "#2522C9", yellow: "#F8DD24", cream: "#F0EBDD", ink: "#151319", pink: "#F33A9E", grey: "#B9B5AC", white: "#fff" };

function Ink({ box, shapes, shift = [5, 4], w = 4, className, style, children, dot = C.blue, id }: ArtProps & { id: string; box: string; shapes: Shape[]; shift?: [number, number]; w?: number; dot?: string; children?: ReactNode }) {
  return (
    <svg viewBox={box} className={className} style={style} aria-hidden="true" focusable="false" overflow="visible">
      <defs>
        <pattern id={`dots-${id}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="3.5" cy="3.5" r="2.1" fill={dot} /></pattern>
      </defs>
      <g transform={`translate(${shift[0]} ${shift[1]})`}>
        {shapes.filter((s) => s.f).map((s, i) => <path key={i} d={s.d} fill={s.f} fillRule="evenodd" />)}
        {shapes.filter((s) => s.s).map((s, i) => <path key={i} d={s.d} fill={`url(#dots-${id})`} />)}
      </g>
      <g fill="none" stroke={C.ink} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round">
        {shapes.filter((s) => s.line !== false && !s.s).map((s, i) => <path key={i} d={s.d} />)}
      </g>
      {children}
    </svg>
  );
}
const circ = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

export const Camera = (p: ArtProps) => (
  <Ink id="cam" box="0 0 400 300" {...p} shapes={[
    { d: "M96 108L288 100L294 226L100 232Z", f: C.red },
    { d: "M288 128L348 98L354 224L292 200Z", f: C.ink },
    { d: "M104 178L292 172L294 226L100 232Z", s: true },
    { d: circ(128, 62, 44), f: C.yellow }, { d: circ(226, 54, 52), f: C.yellow },
    { d: circ(128, 62, 13), f: C.cream }, { d: circ(226, 54, 15), f: C.cream },
    { d: circ(128, 34, 8), f: C.ink }, { d: circ(104, 76, 8), f: C.ink }, { d: circ(152, 76, 8), f: C.ink },
    { d: circ(226, 22, 9), f: C.ink }, { d: circ(199, 70, 9), f: C.ink }, { d: circ(253, 70, 9), f: C.ink },
    { d: "M186 78A52 52 0 0 0 268 84A60 60 0 0 1 186 78Z", s: true },
    { d: "M60 134L98 130L100 176L62 178Z", f: C.ink }, { d: "M46 138L60 136L62 178L48 178Z", f: C.cream },
    { d: "M118 126L188 123L190 158L120 161Z", f: C.cream }, { d: circ(252, 146, 20), f: C.cream }, { d: circ(252, 146, 9), f: C.blue },
    { d: "M128 137h44M128 147h28" },
    { d: "M176 232L216 230L222 252L172 254Z", f: C.blue }, { d: "M180 254L132 298M212 252L264 298M196 254V298" },
  ]} />
);
export const Clapper = ({ text = "CREATE P", ...p }: ArtProps & { text?: string }) => (
  <svg viewBox="0 0 380 320" aria-hidden="true" focusable="false" overflow="visible" {...p}>
    <defs><pattern id="dots-clap" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="3.5" cy="3.5" r="2" fill={C.blue} /></pattern></defs>
    <path d="M27 125H357V309H27Z" fill={C.ink} /><path d="M27 240L357 200V309H27Z" fill="url(#dots-clap)" opacity=".8" />
    <path d="M20 118H350V302H20Z" fill="none" stroke={C.ink} strokeWidth="4" />
    <g><path d="M27 88H357V125H27Z" fill={C.cream} /><path d="M27 88H62L88 125H27ZM112 88H162L188 125H138ZM212 88H262L288 125H238ZM312 88H357V118L362 125H338Z" fill={C.red} /><path d="M20 80H350V118H20Z" fill="none" stroke={C.ink} strokeWidth="4" /></g>
    <g className="clap-arm" style={{ transformOrigin: "30px 80px" }}><path d="M27 42H357V79H27Z" fill={C.cream} /><path d="M27 79H62L88 42H27ZM112 79H162L188 42H138ZM212 79H262L288 42H238ZM312 79H357V42H338Z" fill={C.red} /><path d="M20 36H350V74H20Z" fill="none" stroke={C.ink} strokeWidth="4" /><circle cx="36" cy="55" r="6" fill={C.ink} /></g>
    <g stroke={C.cream} strokeWidth="2.5"><path d="M27 184H357M27 242H357M140 242V309M250 242V309" /></g>
    <g fill={C.cream} className="clap-text"><text x="42" y="166" fontSize="36">{text}</text><text x="42" y="224" fontSize="26">CUT. CREATE. REPEAT.</text><text x="42" y="286" fontSize="22">TAKE 01</text><text x="156" y="286" fontSize="22">24 FPS</text><text x="264" y="286" fontSize="22">GENT</text></g>
  </svg>
);
export const Razor = (p: ArtProps) => (
  <Ink id="razor" box="0 0 260 130" dot="#8a8894" {...p} shapes={[
    { d: "M22 12H238L248 26L240 36V94L248 104L238 118H22L12 104L20 94V36L12 26ZM70 58H98C100 46 116 46 118 58H142C144 46 160 46 162 58H190V72H162C160 84 144 84 142 72H118C116 84 100 84 98 72H70Z", f: "#d9d8dd" },
    { d: "M22 96H238V118H22Z", s: true }, { d: "M12 104H248M12 26H248" },
  ]} />
);
export const Pencil = (p: ArtProps) => (
  <Ink id="pencil" box="0 0 60 520" {...p} shapes={[
    { d: "M10 60H50V430L30 500L10 430Z", f: C.yellow }, { d: "M36 60H50V430L36 440Z", s: true }, { d: "M10 24Q30 4 50 24V60H10Z", f: C.pink }, { d: "M10 60H50V92H10Z", f: C.grey }, { d: "M10 430Q16 420 23 430Q30 420 37 430Q44 420 50 430L30 500Z", f: C.cream }, { d: "M24 478L36 478L30 500Z", f: C.ink }, { d: "M23 92V428M37 92V428M10 71H50M10 81H50" },
  ]} />
);
export const Football = (p: ArtProps) => (
  <Ink id="ball" box="0 0 120 120" w={3.5} {...p} shapes={[{ d: circ(60, 60, 50), f: C.white }, { d: "M60 40L80 55L72 78H48L40 55Z", f: C.ink }, { d: "M60 40V14M80 55L106 44M72 78L88 100M48 78L32 100M40 55L14 44" }, { d: "M30 98A50 50 0 0 0 108 46Q104 96 30 98Z", s: true }]} />
);
export const Headphones = (p: ArtProps) => (
  <Ink id="phones" box="0 0 160 160" {...p} shapes={[{ d: "M20 104V84C20 8 140 8 140 84V104H126V84C126 26 34 26 34 84V104Z", f: C.blue }, { d: "M14 92H44V146H24Q10 140 14 92Z", f: C.red }, { d: "M146 92H116V146H136Q150 140 146 92Z", f: C.red }, { d: "M24 120H44V146H24ZM116 120H146L136 146H116Z", s: true }]} />
);
export const Mic = (p: ArtProps) => (
  <Ink id="mic" box="0 0 160 300" dot={C.ink} {...p} shapes={[{ d: "M42 60C42 6 118 6 118 60V130C118 184 42 184 42 130Z", f: C.white }, { d: "M84 22C124 20 118 60 118 130C118 168 100 172 84 172Z", s: true }, { d: "M42 66H118M42 90H118M42 114H118M42 138H118" }, { d: "M22 110V136C22 216 138 216 138 136V110" }, { d: "M80 196V266" }, { d: "M36 266H124L132 286H28Z", f: C.white }]} />
);
export const BezierCurve = (p: ArtProps) => (
  <svg viewBox="0 0 300 220" aria-hidden="true" focusable="false" overflow="visible" {...p}>
    <path d="M20 190H280M20 190V20" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" fill="none" opacity=".6" />
    <path className="draw" pathLength={1} d="M20 190C150 190 90 30 280 30" stroke={C.red} strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M20 190H150M280 30H110" stroke="currentColor" strokeWidth="2.5" /><g fill={C.yellow} stroke="currentColor" strokeWidth="3"><rect x="141" y="181" width="18" height="18" /><rect x="101" y="21" width="18" height="18" /><path d="M20 176L34 190L20 204L6 190ZM280 16L294 30L280 44L266 30Z" /></g>
  </svg>
);
export const Keyframe = ({ c = C.yellow, ...p }: ArtProps & { c?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" {...p}><path d="M23 5L37 21L23 37L9 21Z" fill={c} /><path d="M20 3L35 19L20 35L5 19Z" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
);
const arrows = [
  "M8 14C60 -4 128 22 132 84M132 84L112 66M132 84L148 62",
  "M146 12C90 4 30 30 22 88M22 88L10 64M22 88L44 72",
  "M6 60C40 20 70 20 72 46S40 70 46 42S100 10 148 40M148 40L122 30M148 40L128 58",
];
export const Arrow = ({ v = 0, ...p }: ArtProps & { v?: 0 | 1 | 2 }) => (
  <svg viewBox="0 0 156 96" aria-hidden="true" focusable="false" overflow="visible" {...p}><path className="draw" pathLength={1} d={arrows[v]} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Scribble = (p: ArtProps) => (
  <svg viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true" focusable="false" overflow="visible" {...p}><path className="draw" pathLength={1} d="M4 14C70 2 150 4 314 8C230 8 120 12 60 20C140 14 220 14 290 19" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
);
export const Burst = ({ f = C.yellow, o = C.ink, ...p }: ArtProps & { f?: string; o?: string }) => {
  const d = "M200 6L226 78L286 22L282 98L372 74L318 138L396 172L318 196L378 266L288 246L300 330L232 276L206 372L170 282L100 340L112 254L18 274L76 204L4 160L86 138L34 62L122 92L120 14L176 80Z";
  return <svg viewBox="0 0 400 380" aria-hidden="true" focusable="false" overflow="visible" {...p}><path d={d} fill={o} transform="translate(9 9)" /><path d={d} fill={f} stroke={C.ink} strokeWidth="5" strokeLinejoin="miter" /></svg>;
};
export const Reg = (p: ArtProps) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" {...p}><g fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="20" cy="20" r="10" /><path d="M20 0V40M0 20H40" /></g></svg>
);
/** Transform box, the way a layer looks when it's selected. */
export const BBox = ({ className = "" }: { className?: string }) => <span className={`bbox ${className}`} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></span>;
export const Tape = ({ className = "", style }: ArtProps) => <span className={`tape ${className}`} style={style} aria-hidden="true" />;

export const Torn = ({ v = 0, fill, className = "" }: { v?: 0 | 1 | 2 | 3; fill: string; className?: string }) => (
  <svg className={`torn ${className}`} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d={paths.torn[v][0]} fill="#fffdf6" /><path d={paths.torn[v][1]} fill={fill} /></svg>
);
export const Wordmark = ({ className, ink = "currentColor", p = C.red, ghost = C.blue }: { className?: string; ink?: string; p?: string; ghost?: string }) => {
  const w = paths.wordmark;
  return (
    <svg className={className} viewBox={`-4 -4 ${w.w + 10} 110`} role="img" aria-label="Create P Visuals" overflow="visible">
      <path d={w.create + w.visuals} fill={ink} /><path d={w.p} fill={ghost} fillRule="evenodd" transform="translate(5 4)" /><path d={w.p} fill={p} fillRule="evenodd" />
    </svg>
  );
};
export const FilmStrip = ({ frames, className = "" }: { frames: string[]; className?: string }) => (
  <div className={`strip ${className}`} aria-hidden="true"><div className="strip-in">{frames.map((f, i) => <img key={i} src={f} alt="" width="1280" height="720" loading="lazy" decoding="async" />)}</div></div>
);

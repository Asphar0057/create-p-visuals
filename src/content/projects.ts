import type { Category, Project } from "./types";

/* To add a film: add it to tools/media_manifest.json, run `python tools/media.py`,
   then add one object here. Every page, filter and sitemap entry follows from this list. */
const L = { width: 1920, height: 1080 };
const P = { width: 1080, height: 1920 };

export const projects: Project[] = [
  {
    slug: "ttt", title: "Tales of Teenage Tribulations", client: "A Create P Visual production", kind: "personal", category: "Creative",
    format: "Music film", year: 2025, role: "Performer, editor, motion graphics", ...L, duration: 167, stills: 10, featured: true,
    logline: "One performer, a dozen visual languages, no plain cut.",
    description: "A self-produced film where the treatment changes whenever the thought does. Street footage turns into halftone print, a walk leaves red and blue ghosts behind it, a split frame borrows the edge of a film negative, and the end credits are big enough to walk through.",
    techniques: ["Halftone and posterised treatments", "Red and blue motion trails", "Sky replacement", "Cut-out outlines", "Title design with the subject in front of the type"],
    credits: "Shot by Tawheed Ali", source: "Creative / Damn Final 1.mp4",
  },
  {
    slug: "camping-heroes", title: "Meet the Camping Heroes", client: "Flamingles", kind: "client", category: "Socials",
    format: "Vertical ad", year: 2026, role: "Post-production", ...P, duration: 29, stills: 8, featured: true,
    logline: "Every campsite regular gets a freeze-frame and a name.",
    description: "Social advertising for the Camping Bingo game. The film introduces one campsite stereotype after another, and each one gets the same gag: the world drops to black and white, the character is cut out with a rough white edge, and a yellow name strip slams across the frame.",
    techniques: ["Freeze-frame character cards", "Cut-out with hand-cut white edge", "Selective colour", "Typewriter name strips", "Branded end card"],
    source: "Socials / Meet the camping heroes 1",
  },
  {
    slug: "camping-countdown", title: "The Countdown", client: "Flamingles", kind: "client", category: "Socials",
    format: "Vertical ad", year: 2026, role: "Post-production", ...P, duration: 26, stills: 8,
    logline: "A beer, a clock, and a very unnecessary obstacle course.",
    description: "Social advertising for the Camping Bingo game. A clock strikes, and a camper sprints, slides and dives across the whole site to tick off one square. The joke lives in the pace, so each stunt gets just long enough to land before the next one starts.",
    techniques: ["Cutting on action", "Comic pacing", "Held final beat", "Product reveal with campaign line"],
    source: "Socials / Countdown with text changes.mp4",
  },
  {
    slug: "oude-haven", title: "Oude Haven Skatepark", client: "Urban Basic", kind: "client", category: "Mini-Doc",
    format: "Mini-documentary", year: 2026, role: "Edit and post-production", ...L, duration: 148, stills: 8, featured: true,
    logline: "The people who sweep the leaves so everyone else can ride.",
    description: "A short documentary about a skatepark in Hilversum, told by the riders who use it. Their interviews carry the story while the cutaways do the arguing: cracked concrete, wet leaves, someone with a broom. It moves from what the park means to them to what it needs next.",
    techniques: ["Interview-led structure", "Cutaways as evidence", "Bilingual subtitles", "Name and role lower thirds", "Title cards"],
    source: "Mini-Doc / Hilversum Documentary 7.mp4",
  },
  {
    slug: "sietse-teaser", title: "Sietse: No Rules", client: "Urban Basic", kind: "client", category: "Mini-Doc",
    format: "Podcast teaser", year: 2026, role: "Edit and motion graphics", ...L, duration: 53, stills: 7,
    logline: "A long conversation, boiled down to the sentence that matters.",
    description: "A teaser for an Urban Basic podcast episode on BMX, school and motivation. The captions work as a second performer. They arrive in the rhythm of the speech, and the phrase worth remembering turns orange and grows.",
    techniques: ["Kinetic captions", "Emphasis through scale and colour", "Two-camera conversation edit", "Contextual B-roll", "Logo animation"],
    source: "Mini-Doc / Sietse Teaser for pod.mp4",
  },
  {
    slug: "not-your-average", title: "I'm Not Your Average", client: "Personal", kind: "personal", category: "Creative",
    format: "Motion graphics", year: 2025, role: "Motion graphics and edit", ...P, duration: 22, stills: 7, featured: true,
    logline: "A birthday message treated like a title sequence.",
    description: "A friend turning twenty, introduced like the lead of a graphic novel. Snapshots are crushed to black and white, pulled out of their backgrounds and surrounded by narration set as type, with one colour allowed in: red.",
    techniques: ["High-contrast threshold portraits", "Type as narration", "One-colour palette", "Cut-out compositing"],
    source: "Creative / Happy 20th Birthday Parthav.mp4",
  },
  {
    slug: "ad-lib", title: "Ad Lib", client: "Personal", kind: "personal", category: "Creative",
    format: "Square experiment", year: 2025, role: "Edit and motion graphics", width: 1080, height: 1080, duration: 15, stills: 7,
    logline: "Fifteen seconds. Torn paper, tape noise, liquid type.",
    description: "A pocket-sized mixed-media study. Torn newsprint, camcorder overlays, hand-drawn lettering and liquid distortion all take a turn with the same simple portrait footage.",
    techniques: ["Mixed-media collage", "Lyric lettering", "Liquid distortion", "Paper-texture transitions"],
    source: "Creative / Project A.mp4",
  },
  {
    slug: "wedding-invite", title: "The Wedding Invite", client: "Private client", kind: "client", category: "Events",
    format: "Invitation film", year: 2024, role: "Edit", ...L, duration: 40, stills: 6,
    logline: "An engagement film that doubles as the invitation.",
    description: "The client asked for one film to do two jobs: remember the engagement and invite everyone to the wedding. Oversized yellow names run behind the couple, the ceremony plays out between them, and the date closes it.",
    techniques: ["Type behind the subject", "Film-gate transition", "Highlight selection", "Date reveal"],
    source: "Events / Jayanth Wedding Invite.mp4",
  },
  {
    slug: "one-bms", title: "One Year of OneBMS", client: "Bristol Myers Squibb, Hyderabad", kind: "client", category: "Events",
    format: "Corporate event film", year: 2024, role: "Freelance edit", ...L, duration: 100, stills: 8, featured: true,
    logline: "A first anniversary that doesn't feel like a slideshow.",
    description: "A freelance film marking the first year of a corporate office. It covers talks, games and a very large group photo, and swaps the visual register as it goes so the formal half and the fun half both get their due.",
    techniques: ["Film-gate inserts", "Event structure", "Animated supers", "On-brand typography"],
    source: "Events / ONEBMS Wrap Up edit.mp4",
  },
  {
    slug: "rat-race", title: "Rat Race", client: "Personal", kind: "personal", category: "Creative",
    format: "Short film", year: 2024, role: "Edit and motion graphics", ...L, duration: 125, stills: 8, featured: true,
    logline: "You gotta run before you walk.",
    description: "A short film about running without knowing why. A college corridor becomes a level select screen: the difficulty goes up, baggage gets unlocked, and the exit keeps moving. A burning match keeps the time.",
    techniques: ["Game-interface graphics", "Match flame as a recurring device", "Tinted, rounded film gate", "Pixel type"],
    credits: "Cinematography by Harishankar", source: "Archive: Creative Editing & Highlighted Works / #0 Rat Race - Short Film.mov",
  },
  {
    slug: "utsav-mixed-media", title: "Utsav '24: Horn OK Please", client: "Utsav '24", kind: "campus", category: "Creative",
    format: "Mixed-media animation", year: 2024, role: "Animation and motion graphics", ...P, duration: 23, stills: 8, featured: true,
    logline: "Truck art, marigolds and a logo that won't sit still.",
    description: "An animated announcement for a college cultural festival. It borrows from Indian truck art and matchbox graphics, echoes a portrait across the frame, then lets the festival logo stretch and flip through colour after colour.",
    techniques: ["Mixed-media collage animation", "Echo and repeat", "Logo distortion", "Kinetic typography"],
    source: "Archive: Creative Editing & Highlighted Works / #4 Mixed Media Animation Utsav.mp4",
  },
  {
    slug: "spotify-pro", title: "Spotify Pro", client: "Concept ad", kind: "personal", category: "Creative",
    format: "Spec commercial", year: 2024, role: "Edit and motion graphics", ...L, duration: 48, stills: 7, featured: true,
    logline: "Put the headphones on and the edit changes.",
    description: "A concept commercial for a product tier that doesn't exist. Each feature gets its own visual idea: the word IMMERSIVE wraps around a rider, NOISE CANCELLATION builds a wall around the frame, and the party arrives one colour at a time.",
    techniques: ["Type interacting with the subject", "Frame-within-frame", "Speed ramps", "Colour-driven finale"],
    note: "Unofficial concept work. Not commissioned by or affiliated with Spotify.",
    source: "Archive: Creative Editing & Highlighted Works / Spotify Pro Ad Visual.mp4",
  },
  {
    slug: "article-19-end-film", title: "Article 19: The End Film", client: "Manipal Institute of Communication", kind: "campus", category: "Creative",
    format: "Festival closing film", year: 2024, role: "Editing lead", ...L, duration: 82, stills: 7,
    logline: "A recap film about failing to finish the recap film.",
    description: "Pranav led the editing department for the institution's flagship media event. The closing film opens on the editor's own desktop, with the deadline messages piling up, and then everything breaks into the recap the messages were asking for.",
    techniques: ["Screen-life storytelling", "Multi-panel collage", "Glitch transitions", "Narrative cold open"],
    source: "Archive: Creative Editing & Highlighted Works / Article 19 - End Film.mp4",
  },
  {
    slug: "dark-truth", title: "Option 1, Option 2", client: "Test edit", kind: "personal", category: "Creative",
    format: "Explainer opening", year: 2025, role: "Edit and motion graphics", ...L, duration: 58, stills: 8,
    logline: "A one-minute lesson in not letting anyone look away.",
    description: "A test edit for the opening minute of a creator documentary. Every sentence of narration gets its own picture, with television sets as chapters, years that spin past like reels, and a headline that fills the screen before you've decided to stay.",
    techniques: ["Narration-led visual changes", "Oversized condensed type", "Television-set framing", "Layered depth"],
    note: "A personal test edit. Not a commissioned film.",
    source: "Archive: Creative Editing & Highlighted Works / test hoodieguy.mp4",
  },
  {
    slug: "maadi-project", title: "Wanderlust Chronicles", client: "The Maadi Project", kind: "client", category: "Socials",
    format: "Travel reel", year: 2024, role: "Edit", ...P, duration: 27, stills: 7,
    logline: "Waterfalls, root bridges and a river to end on.",
    description: "A travel reel that gives each place one clear look before moving on. Rounded frames keep it feeling like a photo album until the landscape takes over the whole screen.",
    techniques: ["Split-screen transitions", "Frame-size changes", "Title design"],
    source: "Archive: Promos for Social Media / Travel Reel - Maadi Project.mp4",
  },
  {
    slug: "utsav-day-4", title: "Utsav '24: Day Four", client: "Utsav '24", kind: "campus", category: "Events",
    format: "Event recap", year: 2024, role: "Edit", ...L, duration: 79, stills: 8,
    logline: "Backstage nerves, then the lights.",
    description: "A dance-heavy day of the festival, cut like a performance of its own. It waits backstage in black and white, and then the stage light floods in and the edit starts landing on the choreography.",
    techniques: ["Cutting to choreography", "Paint-stroke transitions", "Selective colour", "Performer montage"],
    source: "Archive: Recaps and Highlight Reels / #1 Day 4 Recap - Utsav.mp4",
  },
  {
    slug: "article-19-day-1", title: "Article 19: Day One", client: "Manipal Institute of Communication", kind: "campus", category: "Events",
    format: "Event recap", year: 2024, role: "Edit", ...L, duration: 74, stills: 6,
    logline: "Day one, from the ribbon to the group photo.",
    description: "A same-event recap of the festival's opening day. Small details such as henna, tote bags and painted floors hold the bigger moments together, and the crew get the last shot.",
    techniques: ["Detail-led sequencing", "Split screens", "Whip-pan ending", "Title super"],
    source: "Archive: Recaps and Highlight Reels / Article 19 Day 1 Recap 3.mp4",
  },
];

const MEDIA = process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media";
export const media = {
  video: (s: string) => `${MEDIA}/video/${s}.mp4`,
  preview: (s: string) => `${MEDIA}/preview/${s}.mp4`,
  poster: (s: string) => `${MEDIA}/poster/${s}.webp`,
  posterSm: (s: string) => `${MEDIA}/poster/${s}-sm.webp`,
  /** Tiny crops for the hero timeline. Made by tools/thumbs.py. */
  thumb: (s: string) => `${MEDIA}/thumb/${s}.webp`,
  still: (s: string, n: number) => `${MEDIA}/still/${s}-${n}.webp`,
};
export const bySlug = (s: string) => {
  const p = projects.find((x) => x.slug === s);
  if (!p) throw new Error(`Unknown project: ${s}`);
  return p;
};
/** Categories mirror the folders in Pranav's Drive. */
export const categories: Category[] = [...new Set(projects.map((p) => p.category))];
export const isPortrait = (p: Project) => p.height > p.width;
export const tc = (s: number, fps = 25) => {
  const z = (n: number) => String(Math.floor(n)).padStart(2, "0");
  return `${z(s / 60)}:${z(s % 60)}:${z((s % 1) * fps)}`;
};

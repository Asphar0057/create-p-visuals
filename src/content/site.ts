import type { Experience } from "./types";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const person = {
  name: "Pranav Ramachandran",
  roles: ["Video Editor", "Motion Graphics Artist", "Visual Storyteller"],
  location: "Gent, Belgium",
  email: "pranavramc7@gmail.com",
  resume: "/pranav-ramachandran-resume.pdf",
  linkedin: "https://www.linkedin.com/in/pranavramachandran",
  instagram: { studio: { handle: "@createpvisual", url: "https://www.instagram.com/createpvisual/" }, personal: { handle: "@princepranav_07", url: "https://www.instagram.com/princepranav_07/" } },
};

export const metrics = {
  storyrise: [
    { value: "40+", label: "videos edited" },
    { value: "20K+", label: "views per post" },
  ],
  urbanBasic: [
    { value: "14", label: "podcast episodes" },
    { value: "1", label: "film documentary" },
    { value: "4", label: "events supported" },
  ],
};

/** Dates and titles follow the resume. Months are YYYY-MM. */
export const experience: Experience[] = [
  { org: "Manipal Institute of Communication", role: "Bachelors in Media & Communication", start: "2023-07", end: "2026-05", place: "Manipal, India", track: "education", points: ["Where the campus films come from: Utsav '24, Article 19 and a short film shot in the corridors."] },
  { org: "Storyrise, Indian Creator School & Valonk", role: "Freelance Video & Motion Graphics Editor", start: "2024-12", end: "2026-02", place: "Remote", track: "freelance", points: ["50+ short-form video assets for a creator-led agency and an adventure-fashion startup.", "20K+ views per post.", "Mentored a junior editor and managed cross-team production workflows."] },
  { org: "Hogeschool Utrecht", role: "Creative Business, student exchange", start: "2025-01", end: "2025-06", place: "Utrecht, Netherlands", track: "education", points: ["One semester in Utrecht, on exchange from Manipal."] },
  { org: "Urban Basic", role: "Marketing Intern, then Marketing Consultant", start: "2025-04", end: "2026-07", place: "Utrecht, hybrid", track: "work", points: ["Built the content strategy end to end, then produced it.", "14 podcast episodes, 1 film documentary, 4 events supported.", "Kept on for over a year after the internship."] },
  { org: "Flamingles", role: "Content Marketing Strategy Consultant", start: "2025-09", end: "2025-11", place: "Remote, Netherlands", track: "work", points: ["Designed a full-funnel content strategy from scratch.", "Built a 5-pillar content framework the client adopted as its baseline."] },
  { org: "Vlerick Business School", role: "Masters in Marketing Strategy", start: "2026-09", end: "2027-07", place: "Gent, Belgium", track: "education", points: ["Currently studying why audiences do what they do."] },
];

export const toolkit = [
  { id: "story", name: "Story", tag: "Before the first cut", text: "Scripting, ideation, and the one feeling the film should leave behind. A marketing education sits under this layer.", project: "rat-race" },
  { id: "edit", name: "The cut", tag: "Premiere Pro", text: "Structure, selection and rhythm. Where a shot starts and how long it's allowed to stay.", project: "camping-countdown" },
  { id: "type", name: "Type in motion", tag: "Text animation", text: "Words that perform. Captions that follow the breath of a speaker, and titles the subject can stand in front of.", project: "sietse-teaser" },
  { id: "motion", name: "Motion graphics", tag: "After Effects", text: "Cut-outs, collage, echoes, trails and logos that won't sit still.", project: "utsav-mixed-media" },
  { id: "finish", name: "The finish", tag: "Post-production", text: "Treatment, texture and the versions a platform needs. The layer nobody notices until it's missing.", project: "ttt" },
] as const;

export type Category = "Mini-Doc" | "Socials" | "Events" | "Creative";
export type Kind = "client" | "campus" | "personal";

export interface Project {
  slug: string;
  title: string;
  client: string;
  kind: Kind;
  category: Category;
  format: string;
  year: number;
  role: string;
  /** One line used on labels and in the collage. */
  logline: string;
  description: string;
  /** What the edit is doing. Read from the finished film, never from a brief we haven't seen. */
  techniques: string[];
  credits?: string;
  note?: string;
  width: number;
  height: number;
  duration: number;
  stills: number;
  featured?: boolean;
  /** Original folder in Pranav's Drive. */
  source: string;
}
export interface Experience {
  org: string; role: string; start: string; end: string; place: string;
  track: "work" | "freelance" | "education";
  points: string[];
}

// Content model for the conservancy's pages and articles. Everything is plain data so the
// copy can move into dna-admin (static pages, posts) later without touching the components.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "quote"; text: string; cite?: string }
  | { kind: "callout"; title: string; text: string }
  | { kind: "sources"; items: { label: string; url: string }[] };

export interface Section {
  heading: string;
  blocks: Block[];
}

export type Audience = "Agencies" | "Residents" | "Neighbors";

export interface Doc {
  slug: string;
  title: string;
  eyebrow?: string;
  summary: string;
  /** Every page starts as a draft for the board and director to edit. */
  status: "draft" | "published";
  updated: string;
  sections: Section[];
}

export interface Article extends Doc {
  audiences: Audience[];
  /** Questions the board should settle before this goes out. */
  editorNotes?: string[];
}

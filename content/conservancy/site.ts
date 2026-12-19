// Organization details used across the site. Values in [brackets] are placeholders to fill
// in from the certificate of incorporation and the board's decisions.

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_TITLE || "Newtown Creek Conservancy",
  shortName: process.env.NEXT_PUBLIC_SHORT_TITLE || "NCC",
  tagline:
    process.env.NEXT_PUBLIC_SITE_SUBTITLE ||
    "Caring for the creek between Brooklyn and Queens",
  description:
    process.env.NEXT_PUBLIC_PAGE_DESC ||
    "A not-for-profit working to restore Newtown Creek and connect the agencies, residents and neighbors who share it.",
  email:
    process.env.NEXT_PUBLIC_COMPANY_EMAIL ||
    process.env.NEXT_PUBLIC_EMAIL ||
    "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  entity: "[Legal name as filed], a New York not-for-profit corporation",
  director: "[Executive Director name]",
  founder: "[Founder name]"
};

export const nav = [
  { href: "/manifesto", label: "Manifesto" },
  { href: "/charter", label: "Charter" },
  { href: "/conservation", label: "Conservation" },
  { href: "/crm", label: "Community systems" },
  { href: "/articles", label: "Articles" }
];

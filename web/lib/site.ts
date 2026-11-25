export const site = {
  name: "fossnoobs",
  domain: "fossnoobs.com",
  url: "https://fossnoobs.com",
  tagline: "Linux & open source, explained for humans.",
  description:
    "Beginner-friendly Linux tutorials, command-line guides and open source app picks. No gatekeeping, just clear steps you can copy and paste.",
  author: "fossnoobs",
  email: "hello@fossnoobs.com",
  partnersEmail: "partners@fossnoobs.com",
  social: { x: "https://x.com/fossnoobs", instagram: "https://instagram.com/fossnoobs" },
};

export const categories = {
  "command-line": { label: "Command Line", blurb: "Terminal commands, shell tips and scripts." },
  distros: { label: "Distros", blurb: "Picking, installing and living with Linux distributions." },
  apps: { label: "Open Source Apps", blurb: "The best free and open source software, tested." },
  guides: { label: "Guides", blurb: "Step-by-step fixes and how-tos." },
  news: { label: "News", blurb: "What changed in the Linux and FOSS world." },
} as const;

export type CategoryKey = keyof typeof categories;

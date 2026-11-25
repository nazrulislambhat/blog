export const site = {
  name: "fossnoobs",
  domain: "fossnoobs.com",
  url: "https://fossnoobs.com",
  tagline: "Tested Linux how-tos.",
  description:
    "Step-by-step Linux how-tos, every command run on a real system before it is published. Clear steps you can copy, paste and trust.",
  author: "fossnoobs",
  email: "hello@fossnoobs.com",
  partnersEmail: "partners@fossnoobs.com",
  ogImage: "/og-default.png",
  themeColor: { light: "#E2E8F0", dark: "#0F172A" },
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

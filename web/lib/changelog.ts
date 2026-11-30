/**
 * What changed on fossnoobs.com, newest first. Add an entry for every change a reader or partner would notice.
 * `type`: launch | feature | design | content | fix | infra.
 */
export type ChangeType = "launch" | "feature" | "design" | "content" | "fix" | "infra";
export type Change = { date: string; type: ChangeType; title: string; items: string[] };

export const changelog: Change[] = [
  {
    date: "2026-11-30",
    type: "design",
    title: "A bigger footer, and FossNoobs as a StackNothing product",
    items: [
      "New footer: a call to action, every section and page, the social channels and a full-width wordmark.",
      "FossNoobs is now presented as a product of StackNothing, the studio that designs, builds and runs it.",
      "The name is written FOSSNOOBS on its own (logo, titles) and FossNoobs inside a sentence.",
    ],
  },
  {
    date: "2026-11-30",
    type: "feature",
    title: "Bigger menu, social channels, changelog and tech stack pages",
    items: [
      "New full menu on desktop and mobile with every topic, the latest how-tos and the site's pages.",
      "Instagram, X and YouTube (@fossnoobs) linked across the site.",
      "This changelog, and a page that explains how the whole site is built and run.",
      "More detail on the About, Newsletter, Advertise and Contact pages, including advertising prices.",
      
    ],
  },
  {
    date: "2026-11-30",
    type: "design",
    title: "New colours",
    items: [
      "The whole brand now uses five colours: black, white, orange, blue and light blue.",
      "Logo, icons, thumbnails, terminal screenshots, cheat sheets and code highlighting redrawn to match.",
      "Space between article cards in every list.",
    ],
  },
  {
    date: "2026-11-30",
    type: "design",
    title: "Flat redesign and new logo",
    items: [
      "No shadows, no 3D, no rounded corners: thin borders, square cards and uppercase labels.",
      "New logo: the Enter key as a flat square with a return arrow, next to FOSSNOOBS.",
      "Dark theme is the default; light theme is one click away.",
    ],
  },
  {
    date: "2026-11-30",
    type: "infra",
    title: "Content moves to a CMS",
    items: [
      "Articles are now written and published in Sanity; publishing rebuilds the site within minutes.",
      "Every pull request is checked for broken links, accessibility, SEO and speed before it can ship.",
    ],
  },
  {
    date: "2026-11-30",
    type: "content",
    title: "Nine new tested how-tos",
    items: [
      "Command Line, Fix It and Switching to Linux guides, each run on Ubuntu 24.04 with the real output shown.",
      "Every command's output on the site is checked against a recorded test session before publishing.",
    ],
  },
  {
    date: "2026-11-30",
    type: "feature",
    title: "Newsletter and cheat sheet",
    items: ["Sign-up form and a free 2-page Linux cheat sheet PDF for subscribers (opens soon)."],
  },
  {
    date: "2026-11-26",
    type: "launch",
    title: "The new fossnoobs.com",
    items: [
      "Rebuilt from scratch as a fast static site, replacing the old WordPress blog.",
      "Twelve sections: five main topics (Command Line, Fix It, Switching to Linux, Open Source Apps, Homelab) and seven smaller ones.",
    ],
  },
];

export const site = {
  name: "FOSSNOOBS",
  /** The brand inside a sentence. Standalone (titles, wordmark, labels) it is FOSSNOOBS. */
  nameInline: "FossNoobs",
  domain: "fossnoobs.com",
  url: "https://fossnoobs.com",
  tagline: "Tested Linux how-tos.",
  description:
    "Step-by-step Linux how-tos, every command run on a real system before it is published. Clear steps you can copy, paste and trust.",
  author: "FossNoobs",
  email: "hello@fossnoobs.com",
  partnersEmail: "partners@fossnoobs.com",
  ogImage: "/og-default.png",
  themeColor: { light: "#FBFBFF", dark: "#0D0106" },
  /**
   * Google AdSense. `client` matches public/ads.txt. Ad units: create them in AdSense (Ads -> By ad unit ->
   * Display ads), then set each unit's data-ad-slot number as a GitHub repo variable
   * (ADSENSE_SLOT_RAIL, ADSENSE_SLOT_END, ADSENSE_SLOT_LISTING). An empty slot renders nothing, so nothing
   * shows until it's filled in. Auto ads (enabled in the AdSense dashboard) work with just the client.
   */
  /**
   * Kit (kit.com) newsletter. formId is the number in your Kit form's embed code
   * (action="https://app.kit.com/forms/<formId>/subscriptions"), set as the GitHub repo variable KIT_FORM_ID.
   * Empty = sign-up boxes are hidden.
   */
  newsletter: { formId: process.env.NEXT_PUBLIC_KIT_FORM_ID || "" },
  adsense: {
    client: "ca-pub-1959520750256343",
    slots: {
      articleRail: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RAIL || "",
      articleEnd: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END || "",
      listing: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING || "",
    },
  },
  social: {
    instagram: "https://www.instagram.com/fossnoobs/",
    x: "https://x.com/fossnoobs",
    youtube: "https://www.youtube.com/@fossnoobs",
  } as Record<"x" | "instagram" | "youtube", string>,
  /** The company that owns and runs fossnoobs. */
  company: { name: "StackNothing LLC", short: "StackNothing", url: "https://stacknothing.com" },
};

export const socialLinks = [
  { key: "instagram", label: "Instagram", handle: "@fossnoobs", url: site.social.instagram, what: "Daily tip carousels: one command, explained in 5–7 slides." },
  { key: "x", label: "X", handle: "@fossnoobs", url: site.social.x, what: "One tip a day, plus a thread for every new how-to." },
  { key: "youtube", label: "YouTube", handle: "@fossnoobs", url: site.social.youtube, what: "Shorts: 15–30 second terminal recordings of a single command." },
] as const;

/**
 * Advertising rate card (USD, before any taxes). Launch pricing while the audience is new; the media kit sent on
 * request has current numbers. Change prices here; the /advertise page reads this list.
 */
export const rateCard = [
  {
    name: "Sponsored how-to",
    price: 450,
    unit: "per article",
    pitch: "A tested, step-by-step guide built around your product.",
    includes: ["Installed and tested on a real system", "Labelled \"Sponsored\" with rel=\"sponsored\" links", "Stays on the site permanently", "1 X post + 1 Instagram carousel announcing it", "1 round of factual corrections"],
  },
  {
    name: "Newsletter sponsorship",
    price: 90,
    unit: "per issue",
    pitch: "The one sponsor slot in the weekly email.",
    includes: ["Logo, 50–80 words and one link", "Top of the email, above the how-tos", "Clicks reported after send", "4 issues for the price of 3"],
  },
  {
    name: "Social bundle",
    price: 250,
    unit: "per bundle",
    pitch: "Your product in the daily-tip formats people save.",
    includes: ["1 Instagram carousel (5–7 slides)", "1 YouTube Short (terminal recording)", "1 X post with image", "Disclosed as a paid partnership", "Shared to all three channels the same week"],
  },
  {
    name: "Tool of the week",
    price: 150,
    unit: "per week",
    pitch: "A featured spot for an app, CLI or service.",
    includes: ["Card on the homepage for 7 days", "Mention in that week's newsletter", "1 X post", "Labelled as sponsored"],
  },
  {
    name: "Honest review",
    price: 400,
    unit: "per review",
    pitch: "We test it and publish what we find, good and bad.",
    includes: ["Hands-on testing on Linux", "Verdict is ours; you get factual corrections only", "Disclosed as sponsored", "1 X post"],
  },
] as const;

/**
 * Categories follow the master plan (docs/PLAN.md): five pillar clusters that every
 * how-to, tip and newsletter item maps to, plus supporting topics. Every category is
 * how-to first: "How to <do X> on Linux", "How to fix <error>", "How to switch from <Y>".
 * `asks` are real questions the section answers; they seed the M2/M7 idea queues.
 */
type Category = {
  label: string;
  nav?: string;
  pillar: boolean;
  blurb: string;
  intro: string;
  asks: readonly string[];
};

export const categories = {
  // ---- pillars (master plan clusters) ----
  "command-line": {
    label: "Command Line",
    pillar: true,
    blurb: "How to get things done in the terminal, one tested command at a time.",
    intro: "Every command here was typed on a real system and the output pasted in. Start with the basics, or find the modern replacement for a command an old tutorial gave you.",
    asks: ["How to find large files", "How to replace ifconfig and netstat", "How to kill a frozen app from the terminal"],
  },
  "fix-it": {
    label: "Fix It",
    pillar: true,
    blurb: "How to fix the Linux errors people actually hit, with the exact message.",
    intro: "Search the error you're seeing. Each fix shows the message, why it happens, the tested fix, and what to try if the first fix doesn't work.",
    asks: ["How to fix \"E: Unable to locate package\"", "How to fix no sound after an update", "How to fix \"Permission denied\" on a script"],
  },
  switching: {
    label: "Switching to Linux",
    nav: "Switching",
    pillar: true,
    blurb: "How to move from Windows or macOS to Linux without losing your files or habits.",
    intro: "Step-by-step moves for people coming from Windows or a Mac: picking a distro, dual boot, moving files, and the Linux way to do what you already know.",
    asks: ["How to dual boot Windows 11 and Ubuntu", "How to run Windows apps on Linux", "How to move your files from a Mac"],
  },
  apps: {
    label: "Open Source Apps",
    nav: "Apps",
    pillar: true,
    blurb: "How to install, set up and replace paid software with open source apps.",
    intro: "Tested installs (apt, dnf, Flatpak, Snap) and honest alternatives to the paid apps you use now, with the settings worth changing on day one.",
    asks: ["How to install apps with Flatpak", "How to replace Photoshop with GIMP or Krita", "How to replace Microsoft Office"],
  },
  homelab: {
    label: "Homelab & Self-Hosting",
    nav: "Homelab",
    pillar: true,
    blurb: "How to run your own services at home on an old PC or a Raspberry Pi.",
    intro: "Docker, home servers and self-hosted apps, explained for first-timers. Each guide lists the hardware it was tested on and how to back it up.",
    asks: ["How to install Docker on Ubuntu", "How to self-host a password manager", "How to set up a Raspberry Pi home server"],
  },
  // ---- supporting topics ----
  distros: {
    label: "Distros",
    pillar: false,
    blurb: "How to choose, install, upgrade and live with a Linux distribution.",
    intro: "Installing, upgrading and maintaining Ubuntu, Fedora, Mint, Debian and Arch, with the release each guide was tested on.",
    asks: ["How to upgrade Ubuntu to the next release", "How to make a bootable USB", "How to choose your first distro"],
  },
  desktop: {
    label: "Desktop & Customisation",
    nav: "Desktop",
    pillar: false,
    blurb: "How to set up and customise GNOME, KDE Plasma and other desktops.",
    intro: "Extensions, themes, shortcuts, displays and fonts: make the desktop work your way without breaking it on the next update.",
    asks: ["How to install GNOME extensions", "How to set up fractional scaling", "How to change the default terminal"],
  },
  "hardware-drivers": {
    label: "Hardware & Drivers",
    nav: "Hardware",
    pillar: false,
    blurb: "How to get graphics cards, Wi-Fi, printers and laptops working on Linux.",
    intro: "NVIDIA and AMD drivers, Wi-Fi chips, printers, Bluetooth and battery life, with the exact hardware each fix was tested on.",
    asks: ["How to install NVIDIA drivers on Ubuntu", "How to fix Wi-Fi not showing up", "How to improve laptop battery life"],
  },
  networking: {
    label: "Networking & SSH",
    nav: "Networking",
    pillar: false,
    blurb: "How to connect, share and work remotely: SSH, firewalls, DNS and VPNs.",
    intro: "SSH keys, file sharing, firewalls, DNS and VPNs, from your first remote login to a locked-down server.",
    asks: ["How to set up SSH keys", "How to open a port with ufw or firewalld", "How to share folders with Windows"],
  },
  "security-privacy": {
    label: "Security & Privacy",
    nav: "Security",
    pillar: false,
    blurb: "How to keep a Linux system updated, backed up and private.",
    intro: "Updates, backups, encryption, passwords and permissions: the habits that keep a personal Linux machine safe.",
    asks: ["How to set up automatic backups", "How to encrypt a USB drive", "How to check what's listening on your ports"],
  },
  "shell-scripting": {
    label: "Shell Scripting & Automation",
    nav: "Scripting",
    pillar: false,
    blurb: "How to automate boring tasks with Bash scripts, cron and systemd timers.",
    intro: "Small, readable scripts you can copy and adapt, plus how to schedule them with cron or systemd timers.",
    asks: ["How to write your first Bash script", "How to schedule a job with cron", "How to rename many files at once"],
  },
  gaming: {
    label: "Gaming on Linux",
    nav: "Gaming",
    pillar: false,
    blurb: "How to play your games on Linux with Steam, Proton and Lutris.",
    intro: "Steam, Proton, Lutris, controllers and performance settings, with the hardware and distro each setup was tested on.",
    asks: ["How to play Windows games with Proton", "How to install Lutris", "How to set up a game controller"],
  },
} as const satisfies Record<string, Category>;

export const pillarKeys = Object.entries(categories).filter(([, c]) => c.pillar).map(([k]) => k) as CategoryKey[];
export const topicKeys = Object.entries(categories).filter(([, c]) => !c.pillar).map(([k]) => k) as CategoryKey[];
export const navLabel = (k: CategoryKey) => ("nav" in categories[k] ? (categories[k] as Category).nav! : categories[k].label);

export type CategoryKey = keyof typeof categories;

/** Absolute URL for a site path or an already-absolute URL (e.g. a Sanity CDN image). */
export const absUrl = (u: string) => (/^https?:\/\//.test(u) ? u : `${site.url}${u}`);

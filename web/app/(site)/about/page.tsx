import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SocialIcon } from "@/components/SocialLinks";
import { getAllPosts } from "@/lib/posts";
import { categories, navLabel, pillarKeys, site, socialLinks, topicKeys } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "fossnoobs publishes tested Linux how-tos: every command run on a real system before it's published. A StackNothing product.",
  alternates: { canonical: "/about" },
};

const h2 = "font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink";

const promises = [
  { k: "01", title: "Tested, not copied", body: "Every command is typed into a clean Ubuntu 24.04 system and the real output is pasted in. If the output on the page doesn't match a recorded test session, the article doesn't publish." },
  { k: "02", title: "Says what it was tested on", body: "Each how-to carries a \"Tested on\" badge with the distro and version, so you know whether it applies to your machine." },
  { k: "03", title: "Covers what goes wrong", body: "Guides include the errors people actually hit, what they mean, and how to get past them, not just the happy path." },
  { k: "04", title: "Explains the why", body: "A short \"what's going on\" for each step, so the next time you can work it out yourself." },
  { k: "05", title: "Kept current", body: "Old commands get replaced (ifconfig → ip, netstat → ss). When a tool changes, the guide is re-tested and the date updated." },
  { k: "06", title: "Honest about money", body: "Ads and sponsorships pay for the site. Every paid placement is labelled, and sponsors never approve a verdict." },
];

const steps = [
  { title: "Pick a real question", body: "Topics come from what beginners actually search and ask: error messages, \"how do I…\", \"what's the Linux version of…\"." },
  { title: "Research the sources", body: "Official documentation, man pages and release notes first. Sources are used for research only; nothing is reworded from another site." },
  { title: "Run every command", body: "A fresh Ubuntu 24.04 system runs each command while a recorder saves the full session, typos and errors included." },
  { title: "Write from the session", body: "The article is written around the recorded output. Screenshots of the terminal are drawn from the same session." },
  { title: "Check before publishing", body: "An automatic check compares every output block in the article with the recordings. A person reviews and approves every post." },
];

export default function About() {
  const posts = getAllPosts();
  const stats = [
    { n: String(posts.length), label: "Tested how-tos" },
    { n: String(Object.keys(categories).length), label: "Topics covered" },
    { n: "100%", label: "Commands run before publishing" },
    { n: "0", label: "Unlabelled ads" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="~$ cat README.md"
        title="About fossnoobs"
        intro="Tested Linux how-tos for people who are new to Linux, switching from Windows or macOS, or who forgot the flags again. Every command on this site was run on a real system before it was published."
      />
      <div className="container-site">
        <ul className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="border border-hairline p-6">
              <p className="font-mono text-4xl text-ink md:text-5xl">{s.n}</p>
              <p className="label mt-3">{s.label}</p>
            </li>
          ))}
        </ul>

        <section className="grid gap-10 pt-20 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="why">
          <div>
            <h2 id="why" className={h2}>Why fossnoobs exists</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink">
            <p>
              Most Linux help online is a forum thread from 2012, a wall of man-page jargon, or an article nobody ran. You copy a command,
              it fails, and you can&apos;t tell whether the guide is wrong or you are.
            </p>
            <p>
              fossnoobs fixes that with one rule: <strong>we only publish what we&apos;ve run.</strong> Each how-to shows the real output you
              should see, the version it was tested on, and what to do when your screen looks different.
            </p>
            <p className="text-muted">
              The name says who it&apos;s for. FOSS is free and open source software; noobs is everyone starting out, which at some point
              was all of us.
            </p>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="promise">
          <h2 id="promise" className={h2}>What every how-to promises</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {promises.map((p) => (
              <li key={p.k} className="border border-hairline p-6">
                <p className="font-mono text-sm text-accent">{p.k}</p>
                <h3 className="mt-3 font-mono text-base uppercase tracking-[0.08em] text-ink">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20" aria-labelledby="how">
          <h2 id="how" className={h2}>How a how-to gets made</h2>
          <ol className="mt-8 grid gap-5 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border border-hairline p-6">
                <p className="font-mono text-3xl text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-mono text-sm uppercase tracking-[0.1em] text-ink">{s.title}</h3>
                <p className="mt-3 text-sm text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-muted">
            The full technical setup, from the test machine to the publishing pipeline, is on{" "}
            <Link href="/stack" className="text-accent underline underline-offset-4">How fossnoobs is built</Link>. Corrections and
            sponsorship rules are in the <Link href="/editorial-policy" className="text-accent underline underline-offset-4">editorial policy</Link>.
          </p>
        </section>

        <section className="grid gap-10 pt-20 lg:grid-cols-2" aria-labelledby="who">
          <div className="border border-hairline p-8">
            <h2 id="who" className={h2}>Who&apos;s behind it</h2>
            <a href={site.company.url} target="_blank" rel="noopener" className="group mt-5 inline-block border border-hairline px-5 py-4 transition-colors hover:border-accent">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">A product of</span>
              <span className="mt-1 block font-mono text-2xl font-bold uppercase tracking-[0.06em] text-ink group-hover:text-accent">[ StackNothing ]</span>
            </a>
            <p className="mt-5 text-ink">
              fossnoobs is designed, built and run by {site.company.name}, an independent studio making fast, accessible web products.
              The site is independent: no investors, no media group, and no sponsor decides what gets written.
            </p>
            <p className="mt-4 text-muted">
              Articles are bylined &quot;fossnoobs&quot; and reviewed by a person before they go live. We don&apos;t invent writers, headshots or
              credentials.
            </p>
          </div>
          <div className="border border-hairline p-8">
            <h2 className={h2}>How we use AI</h2>
            <p className="mt-5 text-ink">
              AI tools help with research, first drafts and checking. They never decide what&apos;s true: commands are run on a real system,
              outputs are checked against recordings, and a person approves every article.
            </p>
            <p className="mt-4 text-muted">
              If a guide is wrong, it&apos;s our mistake to fix, not the tool&apos;s. Email{" "}
              <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">{site.email}</a> and we&apos;ll re-test it.
            </p>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="cover">
          <h2 id="cover" className={h2}>What we cover</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
            <ul className="grid gap-5 sm:grid-cols-2">
              {pillarKeys.map((k) => (
                <li key={k}>
                  <Link href={`/category/${k}`} className="group block h-full border border-hairline p-5 transition-colors hover:border-accent">
                    <span className="font-mono text-sm uppercase tracking-[0.1em] text-ink group-hover:text-accent">{categories[k].label}</span>
                    <span className="mt-2 block text-sm text-muted">{categories[k].blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap content-start gap-2">
              {topicKeys.map((k) => (
                <li key={k}>
                  <Link href={`/category/${k}`} className="inline-block border border-hairline px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent">
                    {navLabel(k)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="follow">
          <h2 id="follow" className={h2}>Follow along</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {socialLinks.map((s) => (
              <li key={s.key}>
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group flex h-full flex-col border border-hairline p-6 transition-colors hover:border-accent">
                  <span className="flex items-center gap-3 text-ink group-hover:text-accent">
                    <SocialIcon name={s.key} size={22} />
                    <span className="font-mono text-sm uppercase tracking-[0.1em]">{s.label}</span>
                  </span>
                  <span className="mt-3 flex-1 text-muted">{s.what}</span>
                  <span className="label mt-4 text-accent">{s.handle} →</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 grid gap-6 border border-hairline p-8 md:grid-cols-3 md:p-10">
          <div className="md:col-span-2">
            <h2 className={h2}>Get in touch</h2>
            <p className="mt-4 text-muted">
              Spotted an outdated command, want a topic covered, or want to work together? We read everything.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end md:justify-center">
            <Link href="/contact" className="btn-primary">Contact ↵</Link>
            <Link href="/advertise" className="btn">Work with us</Link>
          </div>
        </section>
      </div>
    </>
  );
}

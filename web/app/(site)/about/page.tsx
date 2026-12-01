import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SocialIcon } from "@/components/SocialLinks";
import { categories, navLabel, pillarKeys, site, socialLinks, topicKeys } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The StackNothing blog publishes deep dives into JavaScript, TypeScript, React, Next.js and modern CSS, plus case studies and performance write-ups.",
  alternates: { canonical: "/about" },
};

const h2 = "font-mono text-2xl font-bold uppercase tracking-[0.02em] text-ink";

const rules = [
  { title: "Only work we did", body: "Every case study comes from a site that was actually built, audited or fixed. No invented clients, no made-up benchmarks." },
  { title: "Numbers with context", body: "Performance figures say where and how they were measured: lab or field data, device, network and the date of the run." },
  { title: "Show the trade-offs", body: "Every decision cost something. Write-ups cover the options we rejected and why, not just the one that won." },
  { title: "Code you can use", body: "Snippets are taken from working code and trimmed to the part that matters. Where we can, the full source is linked." },
  { title: "Client details stay private", body: "Names, data and anything under NDA are removed or anonymised. The technical lessons stay intact." },
  { title: "Corrected in the open", body: "If something is wrong or out of date, it's fixed and the change is noted at the end of the article." },
];

const formats = [
  { title: "Deep dives", body: "One language or framework feature taken apart: what it does, how it's implemented, and where it bites in production code." },
  { title: "Case studies", body: "A client project from start to finish: the constraints, the architecture, what we chose, and what the result measured." },
  { title: "Performance", body: "A Core Web Vitals, rendering or bundle-size problem traced to its cause, with the fix that moved the numbers." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="// About"
        title="About the blog"
        intro="Engineering notes from StackNothing: how JavaScript, TypeScript, React, Next.js and modern CSS really work, and how to build fast, accessible products with them."
      />
      <div className="container-site">
        <section className="grid gap-10 pt-16 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="why">
          <div>
            <p className="label text-accent">Phase 02 // Knowledge sharing</p>
            <h2 id="why" className={`${h2} mt-3`}>Why this blog exists</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink">
            <p>
              Most framework tutorials stop at the happy path. Production codebases are messier: a React component that re-renders on every
              keystroke, a Next.js route that quietly turned dynamic, a TypeScript type that takes the editor ten seconds to resolve.
            </p>
            <p>
              This blog is where {site.company.short} writes those things up properly: <strong>how it works underneath, why it broke,
              how we proved it, and what fixed it</strong>.
            </p>
            <p className="text-muted">
              It&apos;s written for developers, tech leads and site owners who want to understand their stack, not just tick a box in a
              speed test.
            </p>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="formats">
          <h2 id="formats" className={h2}>Three kinds of writing</h2>
          <ul className="mt-8 grid-cells md:grid-cols-3">
            {formats.map((f) => (
              <li key={f.title} className="card-flat p-6">
                <h3 className="font-mono text-base font-bold uppercase tracking-[0.06em] text-ink">{f.title}</h3>
                <p className="mt-3 text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20" aria-labelledby="rules">
          <h2 id="rules" className={h2}>House rules</h2>
          <dl className="mt-8 border-t border-hairline">
            {rules.map((r) => (
              <div key={r.title} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                <dt className="font-mono text-base font-bold uppercase tracking-[0.06em] text-ink">{r.title}</dt>
                <dd className="text-muted">{r.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-10 pt-20 lg:grid-cols-2" aria-labelledby="who">
          <div className="border border-hairline p-8">
            <h2 id="who" className={h2}>Who writes it</h2>
            <a href={site.company.url} target="_blank" rel="noopener" className="group mt-5 inline-block border border-hairline px-5 py-4 transition-colors hover:border-accent">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Written at</span>
              <span className="mt-1 block font-mono text-2xl font-bold uppercase tracking-[0.04em] text-ink group-hover:text-accent">[ StackNothing ]</span>
            </a>
            <p className="mt-5 text-ink">
              {site.company.name} is a frontend consultancy focused on performance and accessibility. The same work that goes into client
              projects is what ends up here.
            </p>
          </div>
          <div className="border border-hairline p-8">
            <h2 className={h2}>How we use AI</h2>
            <p className="mt-5 text-ink">
              AI tools help with research, outlines and proofreading. They don&apos;t produce the findings: measurements come from runs we did
              ourselves, code comes from working projects, and a person checks every article before it goes live.
            </p>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="cover">
          <h2 id="cover" className={h2}>Topics</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
            <ul className="grid gap-5">
              {pillarKeys.map((k) => (
                <li key={k}>
                  <Link href={`/category/${k}`} className="group block h-full border border-hairline p-5 transition-colors hover:border-accent">
                    <span className="font-mono text-sm font-bold uppercase tracking-[0.08em] text-ink group-hover:text-accent">{categories[k].label}</span>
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
          <ul className="mt-8 grid-cells sm:grid-cols-2 lg:grid-cols-4">
            {socialLinks.map((s) => (
              <li key={s.key} className="card-flat">
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group flex h-full flex-col p-6">
                  <span className="flex items-center gap-3 text-ink group-hover:text-accent">
                    <SocialIcon name={s.key} size={22} />
                    <span className="font-mono text-sm uppercase tracking-[0.1em]">{s.label}</span>
                  </span>
                  <span className="mt-3 flex-1 text-muted">{s.what}</span>
                  <span className="label mt-4 text-accent">{s.handle} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 grid gap-6 border border-hairline p-8 md:grid-cols-[2fr_1fr] md:p-10">
          <div>
            <h2 className={h2}>Have a slow site?</h2>
            <p className="mt-4 text-muted">
              StackNothing builds, audits and speeds up React and Next.js products. If something here sounds like your
              problem, get in touch.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end md:justify-center">
            <a href={site.company.url} target="_blank" rel="noopener" className="btn-primary">Talk to StackNothing ↗</a>
            <Link href="/contact" className="btn">Contact the blog</Link>
          </div>
        </section>
      </div>
    </>
  );
}

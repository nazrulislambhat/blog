import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { rateCard, site, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertise: rates and formats",
  description:
    "Sponsored how-tos, newsletter sponsorships, social bundles and reviews on FossNoobs. Public launch pricing, tested content, every placement labelled.",
  alternates: { canonical: "/advertise" },
};

const h2 = "font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink md:text-3xl";
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const audience = [
  { title: "Switchers", body: "People moving from Windows or macOS, setting up Linux on a laptop or a spare PC for the first time." },
  { title: "Learners", body: "Students and new developers getting comfortable with the terminal, SSH and servers." },
  { title: "Self-hosters", body: "Homelab and VPS tinkerers running their own services, backups and media servers." },
  { title: "Daily users", body: "Developers and sysadmins who live in Linux and want the modern, correct way to do a task." },
];

const fits = [
  "Open source projects and foundations",
  "Developer tools, terminals and editors",
  "VPS, hosting and cloud providers",
  "Privacy, security and backup software",
  "Linux-friendly laptops, mini PCs and NAS",
  "Courses, books and certifications",
];

const process = [
  { title: "Email us", body: `Tell us the product, the goal and your dates at ${site.partnersEmail}.` },
  { title: "Get a plan", body: "Within 2 working days: a format, an angle and dates. The media kit has current audience numbers." },
  { title: "We test it", body: "We install and use your product on a real Linux system, like every other how-to." },
  { title: "You check facts", body: "One round of factual corrections before publishing. The voice and verdict stay ours." },
  { title: "It goes live", body: "Published, labelled and shared. You get the links and the numbers afterwards." },
];

const faqs = [
  { q: "Why are the prices this low?", a: "These are launch prices while the audience is new. Everything booked now keeps its price for the dates agreed. Prices will rise as traffic and subscribers grow; the media kit always has current numbers." },
  { q: "Will you guarantee a positive review?", a: "No. Reviews are honest. If your product isn't a good fit for Linux beginners we'll tell you before we take your money, not after." },
  { q: "Are sponsored links nofollow?", a: "Sponsored and paid links carry rel=\"sponsored\", as Google requires. Mentions inside a sponsored how-to are labelled the same way." },
  { q: "Can I bundle formats?", a: "Yes. A sponsored how-to plus a newsletter slot and a social bundle in the same week gets 15% off the total." },
  { q: "What don't you accept?", a: "Gambling, crypto trading or tokens, \"get rich\" offers, VPNs with misleading claims, and anything we wouldn't install on our own machine." },
  { q: "How do I pay?", a: `Invoices come from ${site.company.name}. Card or bank transfer, half when booking and half on publishing for sponsored how-tos and reviews; in full before sending for newsletter and social slots.` },
];

export default function Advertise() {
  const mailto = (subject: string) => `mailto:${site.partnersEmail}?subject=${encodeURIComponent(subject)}`;
  return (
    <>
      <PageHeader
        eyebrow="~$ sudo apt install your-brand"
        title="Work with FossNoobs"
        intro="Reach people at the exact moment they're setting up Linux, learning the terminal or choosing a tool, with content that's actually tested."
      />
      <div className="container-site">
        <section className="grid gap-10 pt-14 lg:grid-cols-[1fr_1.3fr]" aria-labelledby="who">
          <div>
            <h2 id="who" className={h2}>Who reads FossNoobs</h2>
            <p className="mt-4 text-muted">
              Beginners and switchers who want something that works the first time, plus the experienced users who send them our links.
              Visitors arrive from search, Instagram, X and YouTube.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {audience.map((a) => (
              <li key={a.title} className="border border-hairline p-5">
                <h3 className="font-mono text-sm uppercase tracking-[0.1em] text-ink">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20" aria-labelledby="pricing">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label text-accent">Launch pricing · USD</p>
              <h2 id="pricing" className={`${h2} mt-3`}>Rates</h2>
            </div>
            <p className="max-w-md text-sm text-muted">Prices exclude any applicable taxes. Bundles of two or more formats in the same week: 15% off.</p>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rateCard.map((r, i) => (
              <li key={r.name} className={`flex flex-col border p-6 md:p-8 ${i === 0 ? "border-enter" : "border-hairline"}`}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-mono text-base uppercase tracking-[0.08em] text-ink">{r.name}</h3>
                  {i === 0 && <span className="bg-enter px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-black">Recommended</span>}
                </div>
                <p className="mt-2 text-sm text-muted">{r.pitch}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-mono text-4xl text-ink">{usd(r.price)}</span>
                  <span className="label">{r.unit}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2 border-t border-hairline pt-5 text-sm text-ink">
                  {r.includes.map((x) => (
                    <li key={x} className="flex gap-3"><span className="font-mono text-accent" aria-hidden="true">+</span>{x}</li>
                  ))}
                </ul>
                <a href={mailto(`Booking: ${r.name}`)} className={`${i === 0 ? "btn-primary" : "btn"} mt-8`}>Book this ↵</a>
              </li>
            ))}
            <li className="flex flex-col justify-between border border-dashed border-hairline p-6 md:p-8">
              <div>
                <h3 className="font-mono text-base uppercase tracking-[0.08em] text-ink">Something else?</h3>
                <p className="mt-2 text-sm text-muted">
                  A series, a launch week, a comparison against alternatives, or a custom tool on the site. Tell us what you need and we&apos;ll quote it.
                </p>
              </div>
              <a href={mailto("Custom partnership")} className="btn mt-8">Ask for a quote</a>
            </li>
          </ul>
        </section>

        <section className="grid gap-10 pt-20 md:grid-cols-2" aria-labelledby="fit">
          <div>
            <h2 id="fit" className={h2}>Great fits</h2>
            <ul className="mt-6 border-t border-hairline">
              {fits.map((f) => (
                <li key={f} className="flex gap-3 border-b border-hairline py-3 text-ink"><span className="font-mono text-accent" aria-hidden="true">+</span>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>Ground rules</h2>
            <ul className="mt-6 space-y-4 text-muted">
              <li><strong className="text-ink">Labelled, always.</strong> &quot;Sponsored&quot; at the top of the article and on every social post.</li>
              <li><strong className="text-ink">Tested like everything else.</strong> If it doesn&apos;t work on Linux, we won&apos;t publish a guide saying it does.</li>
              <li><strong className="text-ink">Our voice, our verdict.</strong> You review facts, not opinions.</li>
              <li><strong className="text-ink">No hidden extras.</strong> No link selling, no undisclosed affiliate deals. Details in the <Link href="/editorial-policy" className="text-accent underline underline-offset-4">editorial policy</Link>.</li>
            </ul>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="process">
          <h2 id="process" className={h2}>How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.title} className="border border-hairline p-5">
                <p className="font-mono text-3xl text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-mono text-sm uppercase tracking-[0.1em] text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-20" aria-labelledby="channels">
          <h2 id="channels" className={h2}>Where your placement appears</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            <div className="border border-hairline p-5">
              <h3 className="font-mono text-sm uppercase tracking-[0.1em] text-ink">fossnoobs.com</h3>
              <p className="mt-2 text-sm text-muted">Tested how-tos that rank in search and stay up permanently.</p>
            </div>
            {socialLinks.map((s) => (
              <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" className="border border-hairline p-5 transition-colors hover:border-accent">
                <h3 className="font-mono text-sm uppercase tracking-[0.1em] text-ink">{s.label} {s.handle}</h3>
                <p className="mt-2 text-sm text-muted">{s.what}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="pt-20" aria-labelledby="faq">
          <h2 id="faq" className={h2}>Questions</h2>
          <div className="mt-6 border-t border-hairline">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-hairline">
                <summary className="flex list-none items-center justify-between gap-6 py-5 font-medium text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="font-mono text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-3xl pb-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-20 border border-enter bg-terminal p-8 text-terminal-text md:p-12">
          <p className="font-mono text-sm text-enter">$ ./get-media-kit.sh</p>
          <h2 className="mt-3 font-mono text-3xl uppercase tracking-[0.04em] text-white">Let&apos;s talk</h2>
          <p className="mt-3 max-w-2xl">
            Tell us about your product, your audience and your timeline. We reply within 2 working days with the media kit, open dates
            and a plan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mailto("Partnership enquiry: FossNoobs")} className="btn-primary">Email {site.partnersEmail}</a>
            <a href={mailto("Media kit request")} className="btn border-terminal-text/40 text-terminal-text">Request the media kit</a>
          </div>
          <p className="mt-6 text-sm text-brand-lblue">
            Invoicing by <a href={site.company.url} className="underline underline-offset-4">{site.company.name}</a>.
          </p>
        </section>
      </div>
    </>
  );
}

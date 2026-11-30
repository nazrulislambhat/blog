import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "fossnoobs weekly: one email every Saturday with new tested Linux how-tos, one command worth knowing, and a free Linux cheat sheet PDF when you join.",
  alternates: { canonical: "/newsletter" },
};

const h2 = "font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink";

const inside = [
  { k: "01", title: "New tested how-tos", body: "Everything published that week, with one line on what each one fixes." },
  { k: "02", title: "One command worth knowing", body: "A single command or flag, the output you'll see, and when to reach for it." },
  { k: "03", title: "Old → new", body: "A command old tutorials still teach, and what replaced it (ifconfig → ip, egrep → grep -E)." },
  { k: "04", title: "Fix of the week", body: "A common error message, what it means, and the shortest safe fix." },
];

const faqs = [
  { q: "How often will you email me?", a: "Once a week, on Saturday. Nothing in between, no \"last chance\" emails." },
  { q: "What's in the cheat sheet?", a: "Two A4 pages: old commands and their modern replacements; everyday commands for disk space, searching files, frozen programs, permissions and installing software; and a Windows-to-Linux table. Only commands we've tested. It arrives in your confirmation email." },
  { q: "Is it free?", a: "Yes. Some issues carry one clearly labelled sponsor, which keeps it free." },
  { q: "What happens to my email address?", a: `It's stored by our email provider, Kit, and used only for this newsletter. We never sell or share it. See the privacy policy.` },
  { q: "How do I unsubscribe?", a: "One click, at the bottom of every email. You can also email us and we'll delete your address." },
];

export default function Newsletter() {
  const latest = getAllPosts().slice(0, 4);
  return (
    <>
      <PageHeader
        eyebrow="$ subscribe"
        title="fossnoobs weekly"
        intro="One email every Saturday. New tested how-tos, one command worth knowing, and a free Linux cheat sheet the moment you join."
      />
      <div className="container-site">
        <div className="grid gap-10 pt-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className={h2}>What&apos;s inside</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {inside.map((x) => (
                <li key={x.k} className="border border-hairline p-5">
                  <p className="font-mono text-sm text-accent">{x.k}</p>
                  <h3 className="mt-2 font-mono text-sm uppercase tracking-[0.1em] text-ink">{x.title}</h3>
                  <p className="mt-2 text-sm text-muted">{x.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 border border-hairline p-6">
              <p className="label text-accent">Free when you join</p>
              <h3 className="mt-3 font-mono text-lg uppercase tracking-[0.06em] text-ink">The fossnoobs Linux cheat sheet</h3>
              <p className="mt-2 text-muted">
                A 2-page PDF: deprecated commands and what to type instead, everyday fixes (disk space, search, frozen programs,
                permissions, apt) and a Windows-to-Linux table. Every line was run on Ubuntu 24.04.
              </p>
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            {site.newsletter.formId ? (
              <NewsletterSignup />
            ) : (
              <div className="card-flat p-8">
                <p className="label text-accent">Opening soon</p>
                <p className="mt-3 font-mono text-xl uppercase tracking-[0.04em] text-ink">The first issue is on its way</p>
                <p className="mt-3 text-muted">
                  Sign-ups open in the next few weeks. Until then, follow{" "}
                  <a href={site.social.instagram} className="text-accent underline underline-offset-4">Instagram</a>,{" "}
                  <a href={site.social.x} className="text-accent underline underline-offset-4">X</a> or{" "}
                  <a href={site.social.youtube} className="text-accent underline underline-offset-4">YouTube</a> for a daily tip, or
                  use the <a href="/rss.xml" className="text-accent underline underline-offset-4">RSS feed</a>.
                </p>
              </div>
            )}
          </div>
        </div>

        <section className="pt-20" aria-labelledby="sample">
          <h2 id="sample" className={h2}>A typical issue</h2>
          <div className="mt-6 max-w-3xl border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
              <span className="label">From: fossnoobs weekly</span>
              <span className="label">Saturday</span>
            </div>
            <div className="space-y-5 p-6">
              <p className="font-mono text-lg uppercase tracking-[0.04em] text-ink">This week: stop typing ifconfig</p>
              <div>
                <p className="label text-accent">New how-tos</p>
                <ul className="mt-2 space-y-1.5">
                  {latest.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="text-ink underline-offset-4 hover:text-accent hover:underline">{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label text-accent">Command worth knowing</p>
                <pre className="mt-2 overflow-x-auto bg-terminal p-4 font-mono text-sm text-terminal-text">$ ip -br addr</pre>
                <p className="mt-2 text-sm text-muted">One line per network interface with its state and address: the quick way to answer &quot;am I connected?&quot;.</p>
              </div>
              <p className="border-t border-hairline pt-4 text-sm text-muted">Unsubscribe in one click · fossnoobs, a brand of {site.company.name}</p>
            </div>
          </div>
        </section>

        <section className="pt-20" aria-labelledby="faq">
          <h2 id="faq" className={h2}>Questions</h2>
          <div className="mt-6 max-w-4xl border-t border-hairline">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-hairline">
                <summary className="flex list-none items-center justify-between gap-6 py-5 font-medium text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="font-mono text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-6 text-muted">
                  {f.a}
                  {f.q.startsWith("What happens") && <> <Link href="/privacy-policy" className="text-accent underline underline-offset-4">Privacy policy</Link>.</>}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

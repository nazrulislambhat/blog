import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SocialIcon } from "@/components/SocialLinks";
import { site, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report an outdated command, suggest a how-to, or talk partnerships with FossNoobs.",
  alternates: { canonical: "/contact" },
};

const mail = (to: string, subject: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}`;

const reasons = [
  {
    title: "A command didn't work",
    body: "Tell us the article, your distro and version, the command, and the full output you got. We re-run it and fix or update the guide.",
    href: mail(site.email, "Correction: "),
    cta: "Report a problem",
    reply: "Usually within 2–3 days",
  },
  {
    title: "Suggest a how-to",
    body: "An error message you keep hitting, a Windows habit you can't replace, an app you want explained. Real questions make the best guides.",
    href: mail(site.email, "How-to idea: "),
    cta: "Send an idea",
    reply: "Every idea is read",
  },
  {
    title: "Brands & partnerships",
    body: "Sponsored how-tos, newsletter slots, social bundles and reviews. Rates are public on the advertise page.",
    href: "/advertise",
    cta: "See rates",
    reply: "Reply within 2 working days",
  },
  {
    title: "Press, legal & privacy",
    body: "Data requests, copyright questions or anything about the company behind FossNoobs.",
    href: mail(site.email, "Legal / privacy: "),
    cta: "Email us",
    reply: "Within 30 days, usually much sooner",
  },
];

const faqs = [
  {
    q: "Can you help me fix my own Linux problem?",
    a: "We can't offer one-to-one support, but send the error message: if several people hit it, it becomes a tested how-to that helps everyone. For urgent help, your distro's forum (Ask Ubuntu, Fedora Discussion, the Arch forums) is the fastest route.",
  },
  {
    q: "I found a mistake. How fast will it be fixed?",
    a: "Factual errors are re-tested and corrected first, usually within a few days. Corrected articles get an updated date, and anything significant is noted at the end of the article.",
  },
  {
    q: "Do you accept guest posts?",
    a: "Not at the moment. Every how-to is tested and written in-house so the \"tested\" promise holds.",
  },
  {
    q: "Do you sell links or do link swaps?",
    a: "No. Sponsored content is clearly labelled and its links carry rel=\"sponsored\", as Google requires.",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="~$ ping fossnoobs.com"
        title="Contact"
        intro="Corrections, ideas, partnerships, or just a thank-you: a person reads every message."
      />
      <div className="container-site">
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {reasons.map((r) => {
            const external = !r.href.startsWith("/");
            const cls = "btn-primary mt-6 self-start";
            return (
              <li key={r.title} className="flex flex-col border border-hairline p-6 md:p-8">
                <h2 className="font-mono text-base uppercase tracking-[0.08em] text-ink">{r.title}</h2>
                <p className="mt-3 flex-1 text-muted">{r.body}</p>
                <p className="label mt-5">{r.reply}</p>
                {external ? <a href={r.href} className={cls}>{r.cta} ↵</a> : <Link href={r.href} className={cls}>{r.cta} ↵</Link>}
              </li>
            );
          })}
        </ul>

        <section className="grid gap-5 pt-16 lg:grid-cols-3" aria-labelledby="direct">
          <div className="border border-hairline p-6 lg:col-span-1">
            <h2 id="direct" className="label">Email</h2>
            <ul className="mt-4 space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="font-mono text-lg text-ink underline-offset-4 hover:text-accent hover:underline">{site.email}</a>
                <p className="mt-1 text-sm text-muted">Readers: corrections, ideas, questions</p>
              </li>
              <li>
                <a href={`mailto:${site.partnersEmail}`} className="font-mono text-lg text-ink underline-offset-4 hover:text-accent hover:underline">{site.partnersEmail}</a>
                <p className="mt-1 text-sm text-muted">Brands, sponsors, media kit requests</p>
              </li>
            </ul>
          </div>
          <div className="border border-hairline p-6 lg:col-span-2">
            <h2 className="label">Social</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {socialLinks.map((s) => (
                <li key={s.key}>
                  <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group flex items-center gap-3 text-ink hover:text-accent">
                    <span className="grid h-11 w-11 place-items-center border border-hairline group-hover:border-accent"><SocialIcon name={s.key} /></span>
                    <span>
                      <span className="block font-mono text-sm uppercase tracking-[0.1em]">{s.label}</span>
                      <span className="block text-sm text-muted">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">DMs are open, but email is the best place for corrections because we can keep track of them.</p>
          </div>
        </section>

        <section className="pt-16" aria-labelledby="faq">
          <h2 id="faq" className="font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink">Before you write</h2>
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

        <p className="mt-12 text-sm text-muted">
          FossNoobs is a <a href={site.company.url} className="text-accent underline underline-offset-4">StackNothing</a> product, operated by {site.company.name}.
        </p>
      </div>
    </>
  );
}

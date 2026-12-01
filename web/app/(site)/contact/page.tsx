import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { SocialIcon } from "@/components/SocialLinks";
import { site, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report a mistake in an article, suggest a topic, or talk to StackNothing about a project.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  {
    title: "Something in an article is wrong",
    body: "Tell us the article, what's wrong or out of date, and your setup (versions, hosting, plugins or modules). We check it and correct the post.",
    cta: "Report a correction",
  },
  {
    title: "Suggest a topic",
    body: "A cache that won't hit, a Core Web Vitals metric that won't move, an architecture question you keep running into. Real problems make the best write-ups.",
    cta: "Send an idea",
  },
  {
    title: "Work with StackNothing",
    body: "Performance audits, cache diagnostics, rebuilds and frontend architecture for WordPress, WooCommerce, Drupal and Next.js sites.",
    cta: "Start a project",
  },
];

const faqs = [
  {
    q: "Can you look at my site for free?",
    a: "We can't debug individual sites through the blog, but if your problem is a common one it may become an article. For hands-on help, StackNothing takes on audits and fixes as paid projects.",
  },
  {
    q: "Do you accept guest posts?",
    a: "Not at the moment. Everything here comes from StackNothing's own projects so the numbers and code can be trusted.",
  },
  {
    q: "Can I reuse code from an article?",
    a: "Yes. Code snippets are free to use in your own projects. A link back is appreciated but not required.",
  },
  {
    q: "Do you sell links or sponsored posts?",
    a: "No. There are no ads, sponsored posts or paid links on this blog.",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="// Contact"
        title="Contact"
        intro="Corrections, topic ideas or a project: everything goes through stacknothing.com, and a person reads every message."
      />
      <div className="container-site">
        <ul className="mt-12 grid-cells md:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="card-flat flex flex-col p-6 md:p-8">
              <h2 className="font-mono text-base font-bold uppercase tracking-[0.06em] text-ink">{r.title}</h2>
              <p className="mt-3 flex-1 text-muted">{r.body}</p>
              <a href={site.company.url} target="_blank" rel="noopener" className="btn-primary mt-6 self-start">{r.cta} ↗</a>
            </li>
          ))}
        </ul>

        <section className="pt-16" aria-labelledby="social">
          <h2 id="social" className="label">Social</h2>
          <ul className="mt-4 grid-cells sm:grid-cols-2 lg:grid-cols-4">
            {socialLinks.map((s) => (
              <li key={s.key} className="card-flat">
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group flex items-center gap-3 p-5 text-ink hover:text-accent">
                  <span className="grid h-11 w-11 place-items-center border border-hairline group-hover:border-accent"><SocialIcon name={s.key} /></span>
                  <span>
                    <span className="block font-mono text-sm uppercase tracking-[0.1em]">{s.label}</span>
                    <span className="block text-sm text-muted">{s.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-16" aria-labelledby="faq">
          <h2 id="faq" className="font-mono text-2xl font-bold uppercase tracking-[0.02em] text-ink">Before you write</h2>
          <div className="mt-6 border-t border-hairline">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-hairline">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="font-mono text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-3xl pb-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

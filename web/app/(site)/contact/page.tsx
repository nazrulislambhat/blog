import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with fossnoobs.", alternates: { canonical: "/contact" } };

const cards = [
  { title: "Corrections & tips", body: "Found an outdated command or have a topic request?", href: `mailto:${site.email}?subject=${encodeURIComponent("Correction / tip")}`, cta: site.email },
  { title: "Brands & partnerships", body: "Sponsored tutorials, reviews and social campaigns.", href: "/advertise", cta: "See partnership options" },
  { title: "Social", body: "Follow along and send us a DM.", href: site.social.x, cta: "@fossnoobs on X" },
];

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="~$ ping fossnoobs.com" title="Contact" intro="We read everything. Replies usually within a few days." />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-12 sm:px-6 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-ink-700 dark:bg-ink-800">
            <h2 className="font-semibold text-slate-900 dark:text-white">{c.title}</h2>
            <p className="mt-2 flex-1 text-slate-600 dark:text-slate-400">{c.body}</p>
            {c.href.startsWith("/") ? (
              <Link href={c.href} className="mt-4 font-medium text-brand-700 underline underline-offset-4 dark:text-brand-400">{c.cta}</Link>
            ) : (
              <a href={c.href} className="mt-4 font-medium text-brand-700 underline underline-offset-4 dark:text-brand-400">{c.cta}</a>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NewsletterSignup from "@/components/NewsletterSignup";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "One email a week with new tested Linux how-tos, plus a free Linux cheat sheet PDF when you join.",
  alternates: { canonical: "/newsletter" },
};

export default function Newsletter() {
  return (
    <>
      <PageHeader eyebrow="$ subscribe" title="The fossnoobs newsletter" intro="One email a week. New tested how-tos, one command worth knowing, and nothing else." />
      <div className="container-site grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="prose-fn max-w-xl">
          <h2>What you get</h2>
          <ul>
            <li><strong>A free Linux cheat sheet</strong> (2-page PDF) as soon as you confirm your email</li>
            <li><strong>One email a week</strong> with that week&apos;s new how-tos</li>
            <li><strong>Only tested commands</strong>: everything is run on a real system before we publish it</li>
          </ul>
          <h2>What you don&apos;t get</h2>
          <ul>
            <li>Daily emails, or your address passed to anyone else</li>
            <li>Anything that makes it hard to unsubscribe: every email has a one-click link</li>
          </ul>
        </div>
        <div>
          {site.newsletter.formId ? (
            <NewsletterSignup />
          ) : (
            <p className="card-flat p-6 text-muted">The newsletter opens soon. Check back in a few days.</p>
          )}
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertise & brand partnerships",
  description: "Reach developers, sysadmins and Linux learners. Sponsored tutorials, reviews and social campaigns with fossnoobs.",
  alternates: { canonical: "/advertise" },
};

const offers = [
  { title: "Sponsored tutorial", body: "A practical, in-depth guide built around your product: install, configure, use. Clearly labelled as sponsored, written in our voice, and published permanently on the site." },
  { title: "Product review", body: "We install and test your app or hardware and publish an honest review. You get factual corrections before publishing; you don't get to approve the verdict." },
  { title: "Social campaign", body: "Short-form posts, carousels and threads on X and Instagram that show your product solving a real problem, with disclosure on every post." },
  { title: "Newsletter & site placements", body: "Banner or native placements across relevant categories once our newsletter launches. Ask about current availability." },
];

const fits = ["Open source projects and foundations", "Developer tools, terminals and IDEs", "Hosting, VPS and cloud providers", "Privacy and security software", "Linux-friendly hardware", "Courses and certifications"];

export default function Advertise() {
  const mail = `mailto:${site.partnersEmail}?subject=${encodeURIComponent("Partnership enquiry: fossnoobs")}`;
  return (
    <>
      <PageHeader
        eyebrow="~$ sudo apt install your-brand"
        title="Work with fossnoobs"
        intro="Put your product in front of people actively learning Linux, open source and the command line, at the moment they're looking for the right tool."
      />
      <div className="container-site">
        <section aria-labelledby="offer-heading" className="pt-14">
          <h2 id="offer-heading" className="font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink">What we offer</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {offers.map((o) => (
              <div key={o.title} className=" border border-hairline bg-surface p-6">
                <h3 className="font-mono text-sm font-medium uppercase tracking-[0.1em] text-ink">{o.title}</h3>
                <p className="mt-2 text-muted">{o.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="fit-heading" className="grid gap-10 pt-16 md:grid-cols-2">
          <div>
            <h2 id="fit-heading" className="font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink">Great fits</h2>
            <ul className="mt-5 space-y-2">
              {fits.map((f) => (
                <li key={f} className="flex gap-3 text-ink"><span className="font-mono text-accent" aria-hidden="true">✓</span>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink">Our ground rules</h2>
            <ul className="mt-5 space-y-3 text-muted">
              <li>Every paid placement is labelled. No hidden ads, ever.</li>
              <li>We only promote products we&apos;d be comfortable recommending to a beginner.</li>
              <li>No gambling, crypto trading, or &quot;get rich&quot; schemes.</li>
              <li>See our <Link href="/editorial-policy" className="font-medium text-accent underline underline-offset-4">editorial policy</Link> for how sponsored content is handled.</li>
            </ul>
          </div>
        </section>

        <section className="mt-16 overflow-hidden border border-enter/40 bg-terminal p-8 text-terminal-text md:p-12">
          <p className="font-mono text-sm text-[#4ADE80]">$ ./get-media-kit.sh</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-white">Let&apos;s talk</h2>
          <p className="mt-3 max-w-2xl text-terminal-text">
            Tell us about your product, your audience and your timeline. We&apos;ll reply with our media kit (current traffic and audience numbers), available slots and pricing.
          </p>
          <a href={mail} className="btn-primary mt-6">
            Email {site.partnersEmail}
          </a>
        </section>
      </div>
    </>
  );
}

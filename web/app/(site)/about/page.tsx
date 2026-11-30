import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "fossnoobs is an independent site that makes Linux and open source approachable, one clear tutorial at a time.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHeader eyebrow="~$ cat README.md" title="About fossnoobs" intro="Linux and open source, explained for people who are just getting started, and for those who forgot the flags again." />
      <Prose>
        <h2>Why this site exists</h2>
        <p>
          Most Linux help online is either a 2012 forum thread or a wall of man-page jargon. fossnoobs fills the gap: current, tested,
          copy-paste-friendly guides that explain <em>why</em> a command works, not just what to type.
        </p>
        <h2>Who&apos;s behind it</h2>
        <p>
          fossnoobs is an independent, self-funded project run by a software developer who uses Linux every day. There&apos;s no
          big media company behind it, and no investor deciding what gets written.
        </p>
        <h2>How we write</h2>
        <p>
          We research every topic across official documentation, release notes and trusted sources, use AI tools to help with
          research and drafting, and check commands before they&apos;re published. The full process, including how we handle
          corrections and sponsored content, is in our <Link href="/editorial-policy">editorial policy</Link>.
        </p>
        <h2>Get in touch</h2>
        <ul>
          <li>Corrections, tips and questions: <a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li>Brands and partnerships: <Link href="/advertise">work with us</Link></li>
          {site.social.x && site.social.instagram && (
            <li>Follow along on <a href={site.social.x}>X</a> and <a href={site.social.instagram}>Instagram</a></li>
          )}
        </ul>
      </Prose>
    </>
  );
}

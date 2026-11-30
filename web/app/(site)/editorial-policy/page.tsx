import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial policy",
  description: "How FossNoobs researches, writes, tests and corrects its articles, and how we use AI.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicy() {
  return (
    <>
      <PageHeader eyebrow="~$ man FossNoobs" title="Editorial policy" intro="How articles get made here, and what you can expect from us." />
      <Prose>
        <h2>Research</h2>
        <p>Every article starts from primary sources wherever possible: official project documentation, release notes, man pages and distribution changelogs. When other publications cover a topic, we use them as pointers and write our own explanation rather than rewording theirs.</p>
        <h2>Use of AI</h2>
        <p>We use AI tools to speed up research, drafting and image creation. AI output is treated as a first draft: commands are run, facts are checked against their sources, and anything we can&apos;t verify is cut before an article is published.</p>
        <h2>Testing</h2>
        <p>Commands and screenshots come from real systems where practical. Where output is illustrative (for example, example IP addresses), we use reserved documentation ranges so nothing points at a real machine.</p>
        <h2>Corrections</h2>
        <p>Linux moves fast. If something is wrong or outdated, email <a href={`mailto:${site.email}`}>{site.email}</a>. We fix confirmed errors promptly and update the article.</p>
        <h2>Sponsored content and ads</h2>
        <p>Sponsored posts are always labelled &quot;Sponsored&quot; at the top, and sponsors never get final approval over our conclusions. Affiliate and sponsored links are marked and use <code>rel=&quot;sponsored&quot;</code>. Advertising is served by third parties and does not influence what we write.</p>
      </Prose>
    </>
  );
}

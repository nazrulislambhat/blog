import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="~$ cat LICENSE" title="Terms of use" intro="Last updated: 25 November 2026" />
      <Prose>
        <p>{site.domain} (&quot;FossNoobs&quot;) is a product and trade name of <a href={site.company.url}>{site.company.name}</a>, which operates this website. By using {site.domain} you agree to these terms.</p>
        <h2>Content</h2>
        <p>Articles, images and graphics on this site are owned by {site.company.name} unless stated otherwise. You may quote short excerpts with a link back. Code snippets in articles are free to use in your own projects.</p>
        <h2>No warranty</h2>
        <p>Tutorials are provided for educational purposes. Commands, especially those run with <code>sudo</code>, can change or damage your system. Back up important data and understand a command before running it. We are not liable for any loss resulting from following our content.</p>
        <h2>Trademarks</h2>
        <p>Linux® is the registered trademark of Linus Torvalds. Other product names are trademarks of their respective owners and are used for identification only.</p>
        <h2>Contact</h2>
        <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </Prose>
    </>
  );
}

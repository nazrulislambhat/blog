import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="// Terms" title="Terms of use" intro="Last updated: 1 December 2026" />
      <Prose>
        <p>{site.domain} is operated by <a href={site.company.url}>{site.company.name}</a>. By using {site.domain} you agree to these terms.</p>
        <h2>Content</h2>
        <p>Articles, images and graphics on this site are owned by {site.company.name} unless stated otherwise. You may quote short excerpts with a link back. Code snippets in articles are free to use in your own projects.</p>
        <h2>No warranty</h2>
        <p>Articles describe what worked on specific projects. Your stack, hosting and traffic will differ: test changes on a staging site and keep backups before changing production caching, server or build configuration. We are not liable for any loss resulting from following our content.</p>
        <h2>Trademarks</h2>
        <p>WordPress, WooCommerce, Drupal, Next.js and other product names are trademarks of their respective owners and are used for identification only.</p>
        <h2>Contact</h2>
        <p>Questions? Get in touch through <a href={site.company.url}>stacknothing.com</a>.</p>
      </Prose>
    </>
  );
}

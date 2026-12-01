import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", description: "How stacknothing.com/blog handles your data.", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="// Privacy" title="Privacy policy" intro="Last updated: 1 December 2026" />
      <Prose>
        <p>This policy explains what information {site.domain} (&quot;the blog&quot;, &quot;we&quot;) collects when you visit, and how it is used. The blog is operated by <a href={site.company.url}>{site.company.name}</a>, which is responsible for your data. We don&apos;t sell personal data.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Server logs.</strong> Our hosting provider records standard request data (IP address, browser type, pages visited, time of visit) for security and reliability.</li>
          <li><strong>Preferences.</strong> Your light/dark theme choice is stored in your browser&apos;s local storage and never sent to us.</li>
        </ul>
        <h2>No ads, no tracking cookies</h2>
        <p>The blog shows no advertising and sets no advertising or tracking cookies.</p>
        <h2>Analytics</h2>
        <p>We may use privacy-friendly analytics to understand which articles are useful. Analytics data is aggregated and not used to identify you.</p>
        <h2>Contacting us</h2>
        <p>If you get in touch through <a href={site.company.url}>stacknothing.com</a>, that site&apos;s privacy terms cover the message you send.</p>
        <h2>Third-party links</h2>
        <p>Articles link to other websites. Their privacy practices are their own; please review their policies.</p>
        <h2>Your rights</h2>
        <p>Depending on where you live, you may have the right to access, correct or delete personal data we hold about you. Contact us through <a href={site.company.url}>stacknothing.com</a> and we&apos;ll help.</p>
        <h2>Changes</h2>
        <p>We&apos;ll update this page if our practices change and revise the date above.</p>
      </Prose>
    </>
  );
}

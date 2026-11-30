import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", description: "How fossnoobs.com handles your data, cookies and advertising.", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="~$ cat /etc/privacy" title="Privacy policy" intro="Last updated: 25 November 2026" />
      <Prose>
        <p>This policy explains what information {site.domain} (&quot;FossNoobs&quot;, &quot;we&quot;) collects when you visit, and how it is used. FossNoobs is a product and trade name of <a href={site.company.url}>{site.company.name}</a>, which operates this website and is responsible for your data. We don&apos;t sell personal data.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Server logs.</strong> Like most websites, our hosting provider records standard request data (IP address, browser type, pages visited, time of visit) for security and reliability.</li>
          <li><strong>Emails you send us.</strong> If you email us, we keep the message and your address to reply.</li>
          <li><strong>Preferences.</strong> Your light/dark theme choice is stored in your browser&apos;s local storage and never sent to us.</li>
        </ul>
        <h2>Newsletter</h2>
        <p>If you subscribe, your email address is stored by our email provider, Kit (kit.com), and used only to send the FossNoobs newsletter. We never sell or share it. Every email has a one-click unsubscribe link, and you can ask us to delete your address at any time by emailing us.</p>
        <h2>Cookies and advertising</h2>
        <p>We may show ads served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visits to this site and/or other sites on the internet.</p>
        <p>You can opt out of personalised advertising in <a href="https://adssettings.google.com">Google Ads Settings</a>, or opt out of some third-party vendors&apos; use of cookies at <a href="https://www.aboutads.info/choices/">aboutads.info</a>. See also <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
        <p>Visitors in the EEA, UK and Switzerland will be asked for consent before personalised ads or non-essential cookies are used.</p>
        <h2>Analytics</h2>
        <p>We may use privacy-friendly analytics to understand which articles are useful. Analytics data is aggregated and not used to identify you.</p>
        <h2>Third-party links</h2>
        <p>Articles link to other websites. Their privacy practices are their own; please review their policies.</p>
        <h2>Your rights</h2>
        <p>Depending on where you live, you may have the right to access, correct or delete personal data we hold about you. Email <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll help.</p>
        <h2>Changes</h2>
        <p>We&apos;ll update this page if our practices change and revise the date above.</p>
      </Prose>
    </>
  );
}

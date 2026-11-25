import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";

export const metadata: Metadata = { title: "Disclaimer & disclosures", alternates: { canonical: "/disclaimer" } };

export default function Disclaimer() {
  return (
    <>
      <PageHeader eyebrow="~$ cat DISCLOSURE" title="Disclaimer & disclosures" intro="How fossnoobs makes money, in plain words." />
      <Prose>
        <h2>Advertising</h2>
        <p>fossnoobs is free to read and supported by ads. Ads are served by third parties such as Google AdSense and don&apos;t influence our coverage.</p>
        <h2>Affiliate links</h2>
        <p>Some articles contain affiliate links. If you buy through one, we may earn a commission at no extra cost to you. Affiliate links are marked and never change our recommendations.</p>
        <h2>Sponsored content</h2>
        <p>Paid articles and social posts are clearly labelled &quot;Sponsored&quot; or &quot;Ad&quot;. Read more in our <Link href="/editorial-policy">editorial policy</Link>.</p>
        <h2>Accuracy</h2>
        <p>We work hard to keep articles correct and current, but software changes quickly. Always check official documentation for critical systems.</p>
      </Prose>
    </>
  );
}

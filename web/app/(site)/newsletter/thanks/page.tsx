import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Check your inbox",
  robots: { index: false, follow: true },
  alternates: { canonical: "/newsletter/thanks" },
};

export default function Thanks() {
  return (
    <>
      <PageHeader eyebrow="$ echo sent" title="Check your inbox" intro="We've sent you an email. Click the button in it to confirm your address and download the cheat sheet." />
      <div className="container-site py-12">
        <div className="prose-fn max-w-3xl">
          <p>Not there after a few minutes? Check your spam or Promotions folder, and add our address to your contacts so the weekly email lands in your inbox.</p>
          <p>
            While you wait: <Link href="/blog/find-large-files-linux">find what&apos;s eating your disk</Link>, or browse{" "}
            <Link href="/topics">every topic</Link>.
          </p>
        </div>
      </div>
    </>
  );
}

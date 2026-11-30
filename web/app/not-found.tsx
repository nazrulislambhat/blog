import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header latest={getAllPosts().slice(0, 3).map(({ slug, title, categoryLabel, readingMinutes }) => ({ slug, title, categoryLabel, readingMinutes }))} />
    <main id="main" className="container-site py-28 text-center">
      <p className="font-mono text-sm text-muted"><span className="text-accent">~$</span> cd /this-page</p>
      <h1 className="mt-4 font-mono text-3xl font-normal uppercase tracking-[0.04em] text-ink">bash: cd: No such file or directory</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/search" className="btn text-base">Search</Link>
      </div>
    </main>
    <Footer />
    </>
  );
}

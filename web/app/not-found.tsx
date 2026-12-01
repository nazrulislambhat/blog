import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header latest={getAllPosts().slice(0, 3).map(({ slug, title, categoryLabel, readingMinutes }) => ({ slug, title, categoryLabel, readingMinutes }))} />
    <main id="main" className="container-site py-28 text-center">
      <p className="font-mono text-sm text-muted"><span className="text-accent">404</span> // not found</p>
      <h1 className="mt-4 font-mono text-3xl font-bold uppercase tracking-[0.02em] text-ink">This page doesn&apos;t exist</h1>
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

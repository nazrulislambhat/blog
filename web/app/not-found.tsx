import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main" className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-sm text-muted"><span className="text-accent">~$</span> cd /this-page</p>
      <h1 className="mt-4 font-mono text-3xl font-bold text-ink">bash: cd: No such file or directory</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="key-enter">Go home</Link>
        <Link href="/search" className="key text-base">Search</Link>
      </div>
    </main>
    <Footer />
    </>
  );
}

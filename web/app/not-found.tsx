import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main" className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-sm text-slate-500"><span className="text-brand-600 dark:text-brand-400">~$</span> cd /this-page</p>
      <h1 className="mt-4 font-mono text-3xl font-bold text-slate-900 dark:text-white">bash: cd: No such file or directory</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-brand-500 px-5 py-2.5 font-semibold text-ink-900 hover:bg-brand-400">Go home</Link>
        <Link href="/search" className="rounded-xl border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 hover:border-brand-500 dark:border-ink-700 dark:text-slate-200">Search</Link>
      </div>
    </main>
    <Footer />
    </>
  );
}

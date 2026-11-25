import Link from "next/link";
import Logo from "./Logo";
import { categories, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-ink-700">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-slate-600 dark:text-slate-400">{site.description}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Topics</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {Object.entries(categories).map(([k, c]) => (
              <li key={k}><Link href={`/category/${k}`} className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">More</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">About</Link></li>
            <li><Link href="/search" className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">Search</Link></li>
            <li><Link href="/advertise" className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">Advertise</Link></li>
            <li><Link href="/contact" className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">Contact</Link></li>
            <li><a href="/rss.xml" className="text-slate-600 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-400">RSS feed</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center font-mono text-xs text-slate-500 dark:border-ink-700">
        <nav aria-label="Legal" className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {[["Editorial policy","/editorial-policy"],["Privacy","/privacy-policy"],["Terms","/terms"],["Disclaimer","/disclaimer"]].map(([l,h]) => (
            <Link key={h} href={h} className="hover:text-brand-700 dark:hover:text-brand-400">{l}</Link>
          ))}
        </nav>
        © {new Date().getFullYear()} {site.domain} · Free software, free knowledge.
      </div>
    </footer>
  );
}

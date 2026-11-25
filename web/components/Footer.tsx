import Link from "next/link";
import Logo from "./Logo";
import { categories, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{site.description}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">Topics</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {Object.entries(categories).map(([k, c]) => (
              <li key={k}><Link href={`/category/${k}`} className="text-muted hover:text-accent">{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">More</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="text-muted hover:text-accent">About</Link></li>
            <li><Link href="/search" className="text-muted hover:text-accent">Search</Link></li>
            <li><Link href="/advertise" className="text-muted hover:text-accent">Advertise</Link></li>
            <li><Link href="/contact" className="text-muted hover:text-accent">Contact</Link></li>
            <li><a href="/rss.xml" className="text-muted hover:text-accent">RSS feed</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline py-6 text-center font-mono text-xs text-muted">
        <nav aria-label="Legal" className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {[["Editorial policy","/editorial-policy"],["Privacy","/privacy-policy"],["Terms","/terms"],["Disclaimer","/disclaimer"]].map(([l,h]) => (
            <Link key={h} href={h} className="hover:text-accent">{l}</Link>
          ))}
        </nav>
        © {new Date().getFullYear()} {site.domain} · Free software, free knowledge.
      </div>
    </footer>
  );
}

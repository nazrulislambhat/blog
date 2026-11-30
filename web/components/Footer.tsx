import Link from "next/link";
import Logo from "./Logo";
import { categories, navLabel, pillarKeys, site, topicKeys } from "@/lib/site";

export default function Footer() {
  return (
    <footer style={{ viewTransitionName: "site-footer" }} className="mt-24 border-t border-hairline">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{site.description}</p>
          <h2 className="mt-8 font-mono text-xs font-semibold uppercase tracking-wider text-muted">More</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li><Link href="/about" className="text-muted hover:text-accent">About</Link></li>
            <li><Link href="/blog" className="text-muted hover:text-accent">All how-tos</Link></li>
            <li><Link href="/newsletter" className="text-muted hover:text-accent">Newsletter</Link></li>
            <li><Link href="/search" className="text-muted hover:text-accent">Search</Link></li>
            <li><Link href="/advertise" className="text-muted hover:text-accent">Advertise</Link></li>
            <li><Link href="/contact" className="text-muted hover:text-accent">Contact</Link></li>
            <li><a href="/rss.xml" className="text-muted hover:text-accent">RSS feed</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">How-tos</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {pillarKeys.map((k) => (
              <li key={k}><Link href={`/category/${k}`} className="text-muted hover:text-accent">{categories[k].label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">Topics</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {topicKeys.map((k) => (
              <li key={k}><Link href={`/category/${k}`} className="text-muted hover:text-accent">{navLabel(k)}</Link></li>
            ))}
            <li><Link href="/topics" className="text-muted hover:text-accent">All topics</Link></li>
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

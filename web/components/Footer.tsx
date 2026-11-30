import Link from "next/link";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { categories, navLabel, pillarKeys, site, topicKeys } from "@/lib/site";

export default function Footer() {
  return (
    <footer style={{ viewTransitionName: "site-footer" }} className="mt-24 border-t border-hairline">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{site.description}</p>
          <SocialLinks className="mt-5" />
          <h2 className="mt-8 label">More</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li><Link href="/about" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">About</Link></li>
            <li><Link href="/blog" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">All how-tos</Link></li>
            <li><Link href="/newsletter" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">Newsletter</Link></li>
            <li><Link href="/search" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">Search</Link></li>
            <li><Link href="/advertise" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">Advertise</Link></li>
            <li><Link href="/contact" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">Contact</Link></li>
            <li><Link href="/stack" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">How it&apos;s built</Link></li>
            <li><Link href="/changelog" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">Changelog</Link></li>
            <li><a href="/rss.xml" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">RSS feed</a></li>
          </ul>
        </div>
        <div>
          <h2 className="label">How-tos</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {pillarKeys.map((k) => (
              <li key={k}><Link href={`/category/${k}`} className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">{categories[k].label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label">Topics</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {topicKeys.map((k) => (
              <li key={k}><Link href={`/category/${k}`} className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">{navLabel(k)}</Link></li>
            ))}
            <li><Link href="/topics" className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-accent">All topics</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline py-6 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <nav aria-label="Legal" className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {[["Editorial policy","/editorial-policy"],["Privacy","/privacy-policy"],["Terms","/terms"],["Disclaimer","/disclaimer"]].map(([l,h]) => (
            <Link key={h} href={h} className="hover:text-accent">{l}</Link>
          ))}
        </nav>
        © {new Date().getFullYear()} {site.company.name} · fossnoobs is a brand of{" "}
        <a href={site.company.url} className="text-ink underline underline-offset-4 hover:text-accent">{site.company.short}</a>
        {" "}· Free software, free knowledge.
      </div>
    </footer>
  );
}

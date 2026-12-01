import Link from "next/link";
import { SocialIcon } from "./SocialLinks";
import { categories, navLabel, pillarKeys, site, socialLinks, topicKeys } from "@/lib/site";

const col = "font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted";
const link = "group inline-flex items-center gap-2 py-1 text-[15px] text-ink transition-colors hover:text-accent";
const arrow = (
  <span aria-hidden="true" className="-translate-x-1 font-mono text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">→</span>
);

const pages: [string, string][] = [
  ["All writing", "/blog"],
  ["Topics", "/topics"],
  ["About", "/about"],
  ["Changelog", "/changelog"],
  ["Contact", "/contact"],
  ["Search", "/search"],
];

const legal: [string, string][] = [
  ["Privacy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["RSS", "/rss.xml"],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ viewTransitionName: "site-footer" }} className="mt-28">
      {/* ---------- call to action band ---------- */}
      <section className="bg-enter text-white" aria-labelledby="footer-cta">
        <div className="container-site grid items-end gap-8 py-14 md:py-20 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">// Phase 02 — Knowledge sharing</p>
            <h2 id="footer-cta" className="mt-4 font-mono text-4xl font-bold uppercase leading-[1.02] tracking-[0.01em] sm:text-5xl md:text-6xl xl:text-7xl">
              Slow site?<br />We fix that.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <a
              href={site.company.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-between gap-6 border border-white bg-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1f01b9] transition-colors hover:bg-transparent hover:text-white"
            >
              Work with StackNothing <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/blog"
              className="inline-flex items-center justify-between gap-6 border border-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#1f01b9]"
            >
              Read the case studies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="border-t border-hairline bg-ground">
        {/* ---------- link columns ---------- */}
        <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="max-w-xs text-lg leading-snug text-ink">
              Case studies, performance audits and caching deep-dives for WordPress, Drupal and Next.js.
            </p>
            <p className="mt-5 max-w-xs text-sm text-muted">
              Written at {site.company.short}, from work on real production sites.
            </p>
          </div>

          <nav aria-labelledby="f-pillars">
            <h2 id="f-pillars" className={col}>Writing</h2>
            <ul className="mt-5 space-y-1.5">
              {pillarKeys.map((k) => (
                <li key={k}><Link href={`/category/${k}`} className={link}>{categories[k].label}{arrow}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="f-topics">
            <h2 id="f-topics" className={col}>Stacks</h2>
            <ul className="mt-5 space-y-1.5">
              {topicKeys.map((k) => (
                <li key={k}><Link href={`/category/${k}`} className={link}>{navLabel(k)}{arrow}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="f-site" className="col-span-2 sm:col-span-1">
            <h2 id="f-site" className={col}>Blog</h2>
            <ul className="mt-5 space-y-1.5">
              {pages.map(([l, h]) => (
                <li key={h}><Link href={h} className={link}>{l}{arrow}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <h2 className={col}>Follow @stacknothing</h2>
            <ul className="mt-5 border-t border-hairline">
              {socialLinks.map((s) => (
                <li key={s.key} className="border-b border-hairline">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 text-ink transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-3">
                      <SocialIcon name={s.key} size={20} />
                      <span className="font-mono text-sm uppercase tracking-[0.12em]">{s.label}</span>
                    </span>
                    <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">{s.handle} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- giant wordmark ---------- */}
        <div className="container-site overflow-hidden border-t border-hairline pt-10">
          <Link href="/" aria-label="StackNothing Blog home" className="group block">
            <span
              aria-hidden="true"
              className="block whitespace-nowrap font-mono text-[9.4vw] font-bold uppercase leading-[0.9] tracking-[0.01em] text-ink xl:text-[8.6rem]"
            >
              [ STACKNOTHING ]<span className="footer-cursor ml-[0.06em] inline-block h-[0.1em] w-[0.5em] bg-accent align-baseline" />
            </span>
          </Link>
        </div>

        {/* ---------- bottom bar ---------- */}
        <div className="container-site mt-10 flex flex-col gap-5 border-t border-hairline py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <p>© {year} {site.company.name}</p>
            <p>
              The engineering blog of <a href={site.company.url} className="text-ink hover:text-accent">stacknothing.com</a>
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
            {legal.map(([l, h]) =>
              h.endsWith(".xml") ? (
                <a key={h} href={h} className="text-muted hover:text-accent">{l}</a>
              ) : (
                <Link key={h} href={h} className="text-muted hover:text-accent">{l}</Link>
              ),
            )}
            <a href="#top" className="text-accent hover:text-ink">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

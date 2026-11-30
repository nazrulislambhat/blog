import Link from "next/link";
import { SocialIcon } from "./SocialLinks";
import { categories, navLabel, pillarKeys, site, socialLinks, topicKeys } from "@/lib/site";

const col = "font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted";
const link = "group inline-flex items-center gap-2 py-1 text-[15px] text-ink transition-colors hover:text-accent";
const arrow = (
  <span aria-hidden="true" className="-translate-x-1 font-mono text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">→</span>
);

const pages: [string, string][] = [
  ["About", "/about"],
  ["All how-tos", "/blog"],
  ["Newsletter", "/newsletter"],
  ["Advertise", "/advertise"],
  ["Contact", "/contact"],
  ["How it's built", "/stack"],
  ["Changelog", "/changelog"],
  ["Search", "/search"],
];

const legal: [string, string][] = [
  ["Editorial policy", "/editorial-policy"],
  ["Privacy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["Disclaimer", "/disclaimer"],
  ["RSS", "/rss.xml"],
];

/** The flat brand mark: orange square, black return arrow (same drawing as the logo). */
function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" fill="#FF331F" />
      <path d="M84 28.8V72H39" fill="none" stroke="#0D0106" strokeWidth="11" />
      <path d="M51.6 52.8L32.4 72L51.6 91.2" fill="none" stroke="#0D0106" strokeWidth="11" strokeLinecap="square" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ viewTransitionName: "site-footer" }} className="mt-28">
      {/* ---------- call to action band ---------- */}
      <section className="bg-enter text-black" aria-labelledby="footer-cta">
        <div className="container-site grid items-end gap-8 py-14 md:py-20 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">$ ./next-step.sh</p>
            <h2 id="footer-cta" className="mt-4 font-mono text-4xl font-normal uppercase leading-[1.02] tracking-[0.02em] sm:text-5xl md:text-6xl xl:text-7xl">
              Press enter.<br />It works.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link
              href="/blog"
              className="inline-flex items-center justify-between gap-6 border border-black bg-black px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-transparent hover:text-black"
            >
              Read the tested how-tos <span aria-hidden="true">↵</span>
            </Link>
            <Link
              href="/newsletter"
              className="inline-flex items-center justify-between gap-6 border border-black px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-black transition-colors hover:bg-black hover:text-white"
            >
              Get the weekly email <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="border-t border-hairline bg-ground">
        {/* ---------- link columns ---------- */}
        <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="max-w-xs text-lg leading-snug text-ink">
              Tested Linux how-tos. Every command run on a real system before it&apos;s published.
            </p>
            <p className="mt-5 max-w-xs text-sm text-muted">
              For beginners, switchers, and anyone who forgot the flags again.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-block border-b border-accent pb-1 font-mono text-sm text-ink hover:text-accent">
              {site.email}
            </a>
          </div>

          <nav aria-labelledby="f-howtos">
            <h2 id="f-howtos" className={col}>How-tos</h2>
            <ul className="mt-5 space-y-1.5">
              {pillarKeys.map((k) => (
                <li key={k}><Link href={`/category/${k}`} className={link}>{categories[k].label}{arrow}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="f-topics">
            <h2 id="f-topics" className={col}>Topics</h2>
            <ul className="mt-5 space-y-1.5">
              {topicKeys.map((k) => (
                <li key={k}><Link href={`/category/${k}`} className={link}>{navLabel(k)}{arrow}</Link></li>
              ))}
              <li><Link href="/topics" className={`${link} text-accent`}>All topics →</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="f-site" className="col-span-2 sm:col-span-1">
            <h2 id="f-site" className={col}>FOSSNOOBS</h2>
            <ul className="mt-5 space-y-1.5">
              {pages.map(([l, h]) => (
                <li key={h}><Link href={h} className={link}>{l}{arrow}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <h2 className={col}>Follow @fossnoobs</h2>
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
          <Link href="/" aria-label="FossNoobs home" className="group flex items-center gap-[2.5vw] xl:gap-8">
            <Mark className="h-[11vw] w-[11vw] shrink-0 transition-transform duration-300 group-hover:-rotate-6 xl:h-40 xl:w-40" />
            <span
              aria-hidden="true"
              className="whitespace-nowrap font-mono text-[12.6vw] font-medium uppercase leading-[0.8] tracking-[0.02em] text-ink xl:text-[11.6rem]"
            >
              FOSSNOOBS<span className="footer-cursor ml-[0.06em] inline-block h-[0.1em] w-[0.5em] bg-enter align-baseline" />
            </span>
          </Link>
        </div>

        {/* ---------- parent brand: a StackNothing product ---------- */}
        <div className="container-site mt-10">
          <a
            href={site.company.url}
            target="_blank"
            rel="noopener"
            className="group grid items-center gap-6 border border-hairline p-6 transition-colors hover:border-accent md:grid-cols-[auto_1fr_auto] md:gap-10 md:p-8"
          >
            <span className="block">
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">A product of</span>
              <span className="mt-2 block font-mono text-2xl font-bold uppercase tracking-[0.06em] text-ink md:text-3xl">
                [ StackNothing ]
              </span>
            </span>
            <span className="block max-w-xl text-sm text-muted md:border-l md:border-hairline md:pl-10">
              FossNoobs is designed, built and run by {site.company.name}, an independent studio making fast, accessible web
              products. Same people, same standards: tested before it ships.
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              stacknothing.com <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </span>
          </a>
        </div>

        {/* ---------- bottom bar ---------- */}
        <div className="container-site mt-10 flex flex-col gap-5 border-t border-hairline py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <p>
              © {year} {site.company.name} · FossNoobs is a {site.company.short} product
            </p>
            <p>Free software, free knowledge. Built on Linux, served by Cloudflare.</p>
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

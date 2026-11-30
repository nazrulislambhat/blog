"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, navLabel, pillarKeys, site, topicKeys } from "@/lib/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import SocialLinks from "./SocialLinks";

export type MenuPost = { slug: string; title: string; categoryLabel: string; readingMinutes: number };

type PanelId = "howtos" | "company" | null;

const pages = [
  { href: "/about", label: "About", note: "Who runs FossNoobs and how" },
  { href: "/stack", label: "How it's built", note: "The tech stack, in detail" },
  { href: "/changelog", label: "Changelog", note: "What changed, and when" },
  { href: "/newsletter", label: "Newsletter", note: "One email a week + cheat sheet" },
  { href: "/advertise", label: "Advertise", note: "Rates and formats" },
  { href: "/contact", label: "Contact", note: "Corrections, tips, partners" },
];

const navBtn =
  "flex h-full items-center gap-2 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors";

/** Staggered entrance for items inside an opening panel: pass the item's index. */
const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Header({ latest }: { latest: MenuPost[] }) {
  const pathname = usePathname();
  const [panel, setPanel] = useState<PanelId>(null);
  const [mobile, setMobile] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const closeAll = useCallback((restoreFocus = false) => {
    setPanel(null);
    setMobile(false);
    if (restoreFocus) lastTrigger.current?.focus();
  }, []);

  // close on navigation
  useEffect(() => closeAll(), [pathname, closeAll]);

  // Escape closes; click outside the header closes the desktop panel
  useEffect(() => {
    if (!panel && !mobile) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll(true);
    const onClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [panel, mobile, closeAll]);

  // lock page scroll behind the mobile menu
  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", mobile);
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [mobile]);

  const toggle = (id: Exclude<PanelId, null>) => (e: React.MouseEvent<HTMLButtonElement>) => {
    lastTrigger.current = e.currentTarget;
    setPanel((p) => (p === id ? null : id));
  };

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const howtosActive = pathname.startsWith("/category") || pathname.startsWith("/blog") || pathname === "/topics";
  const companyActive = pages.some((p) => active(p.href)) && !active("/newsletter");

  return (
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40">
      {/* dims the page behind an open desktop panel; clicking it closes the panel */}
      <div
        aria-hidden="true"
        onClick={() => closeAll()}
        className={`fixed inset-0 top-16 hidden bg-black/70 transition-opacity duration-300 lg:block ${panel ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div ref={barRef} className="relative border-b border-hairline bg-ground">
        <div className="container-site flex h-16 items-stretch justify-between gap-4">
          <div className="flex items-center"><Logo /></div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex h-full items-stretch border-l border-hairline">
              <li className="border-r border-hairline">
                <button
                  type="button"
                  aria-expanded={panel === "howtos"}
                  aria-controls="menu-howtos"
                  onClick={toggle("howtos")}
                  className={`${navBtn} ${panel === "howtos" || howtosActive ? "text-accent" : "text-muted hover:text-ink"}`}
                >
                  How-tos <Chevron open={panel === "howtos"} />
                </button>
              </li>
              <li className="border-r border-hairline">
                <Link href="/newsletter" className={`${navBtn} ${active("/newsletter") ? "text-accent" : "text-muted hover:text-ink"}`} aria-current={active("/newsletter") ? "page" : undefined}>
                  Newsletter
                </Link>
              </li>
              <li className="border-r border-hairline">
                <Link href="/advertise" className={`${navBtn} ${active("/advertise") ? "text-accent" : "text-muted hover:text-ink"}`} aria-current={active("/advertise") ? "page" : undefined}>
                  Advertise
                </Link>
              </li>
              <li className="border-r border-hairline">
                <button
                  type="button"
                  aria-expanded={panel === "company"}
                  aria-controls="menu-company"
                  onClick={toggle("company")}
                  className={`${navBtn} ${panel === "company" || companyActive ? "text-accent" : "text-muted hover:text-ink"}`}
                >
                  About <Chevron open={panel === "company"} />
                </button>
              </li>
            </ul>
          </nav>

          <div className="flex items-center">
            <Link href="/search" className="grid h-10 w-10 place-items-center text-muted hover:text-ink" aria-label="Search articles">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="ml-2 flex h-10 items-center gap-2 border border-hairline px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
              aria-expanded={mobile}
              aria-controls="menu-mobile"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setMobile((m) => !m);
              }}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity duration-200 ${mobile ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
              {mobile ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* ---------- desktop: How-tos mega panel ---------- */}
        <div id="menu-howtos" className="mega hidden lg:block" data-open={panel === "howtos"} inert={panel !== "howtos"}>
          <div className="container-site grid grid-cols-[1.35fr_1fr_1fr] gap-10 py-10">
            <div>
              <p className="label mega-item" style={stagger(0)}>Main topics</p>
              <ul className="mt-4 grid gap-px border border-hairline bg-hairline">
                {pillarKeys.map((k, i) => (
                  <li key={k} className="mega-item bg-ground" style={stagger(i + 1)}>
                    <Link href={`/category/${k}`} className="group block px-5 py-4 transition-colors hover:bg-surface">
                      <span className="font-mono text-sm uppercase tracking-[0.1em] text-ink group-hover:text-accent">{categories[k].label}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted">{categories[k].blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mega-item" style={stagger(1)}>More topics</p>
              <ul className="mt-4 border-t border-hairline">
                {topicKeys.map((k, i) => (
                  <li key={k} className="mega-item border-b border-hairline" style={stagger(i + 2)}>
                    <Link href={`/category/${k}`} className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent">
                      {navLabel(k)} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/topics" className="btn mega-item mt-6" style={stagger(10)}>All topics →</Link>
            </div>
            <div>
              <p className="label mega-item" style={stagger(2)}>Latest how-tos</p>
              <ul className="mt-4 grid gap-3">
                {latest.map((p, i) => (
                  <li key={p.slug} className="mega-item" style={stagger(i + 3)}>
                    <Link href={`/blog/${p.slug}`} className="group block border border-hairline p-4 transition-colors hover:border-accent">
                      <span className="label text-accent">{p.categoryLabel}</span>
                      <span className="mt-2 block font-medium leading-snug text-ink group-hover:text-accent">{p.title}</span>
                      <span className="label mt-2 block">{p.readingMinutes} min read</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="btn-primary mega-item mt-6" style={stagger(7)}>All how-tos ↵</Link>
            </div>
          </div>
        </div>

        {/* ---------- desktop: About / company panel ---------- */}
        <div id="menu-company" className="mega hidden lg:block" data-open={panel === "company"} inert={panel !== "company"}>
          <div className="container-site grid grid-cols-[2fr_1fr] gap-10 py-10">
            <ul className="grid grid-cols-3 gap-px border border-hairline bg-hairline">
              {pages.map((p, i) => (
                <li key={p.href} className="mega-item bg-ground" style={stagger(i)}>
                  <Link href={p.href} className="group block h-full px-5 py-5 transition-colors hover:bg-surface" aria-current={active(p.href) ? "page" : undefined}>
                    <span className={`font-mono text-sm uppercase tracking-[0.1em] ${active(p.href) ? "text-accent" : "text-ink"} group-hover:text-accent`}>{p.label}</span>
                    <span className="mt-1 block text-sm text-muted">{p.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mega-item" style={stagger(4)}>
              <p className="label">Follow @fossnoobs</p>
              <SocialLinks className="mt-4" />
              <a href={site.company.url} target="_blank" rel="noopener" className="group mt-6 block border border-hairline p-4 transition-colors hover:border-accent">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">A product of</span>
                <span className="mt-1 block font-mono text-lg font-bold uppercase tracking-[0.06em] text-ink group-hover:text-accent">[ StackNothing ]</span>
              </a>
              <a href={`mailto:${site.email}`} className="label mt-4 block hover:text-accent">{site.email}</a>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- mobile: full-screen menu ---------- */}
      <div id="menu-mobile" className="mobile-menu lg:hidden" data-open={mobile} inert={!mobile}>
        <nav aria-label="Mobile" className="container-site pb-16 pt-6">
          <Link href="/blog" className="btn-primary mega-item w-full" style={stagger(0)}>All how-tos ↵</Link>

          <p className="label mega-item mt-8" style={stagger(1)}>Main topics</p>
          <ul className="mt-3 border-t border-hairline">
            {pillarKeys.map((k, i) => (
              <li key={k} className="mega-item border-b border-hairline" style={stagger(i + 2)}>
                <Link href={`/category/${k}`} className="flex items-center justify-between py-4 font-mono text-base uppercase tracking-[0.08em] text-ink active:text-accent">
                  {categories[k].label} <span className="text-accent" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="label mega-item mt-8" style={stagger(7)}>More topics</p>
          <ul className="mt-3 grid grid-cols-2 gap-px border border-hairline bg-hairline">
            {topicKeys.map((k, i) => (
              <li key={k} className="mega-item bg-ground" style={stagger(i + 8)}>
                <Link href={`/category/${k}`} className="block px-3 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted active:text-accent">{navLabel(k)}</Link>
              </li>
            ))}
            <li className="mega-item bg-ground" style={stagger(15)}>
              <Link href="/topics" className="block px-3 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">All topics →</Link>
            </li>
          </ul>

          <p className="label mega-item mt-8" style={stagger(10)}>Latest</p>
          <ul className="mt-3 grid gap-3">
            {latest.map((p, i) => (
              <li key={p.slug} className="mega-item" style={stagger(i + 11)}>
                <Link href={`/blog/${p.slug}`} className="block border border-hairline p-4">
                  <span className="label text-accent">{p.categoryLabel}</span>
                  <span className="mt-2 block font-medium leading-snug text-ink">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="label mega-item mt-8" style={stagger(14)}>FOSSNOOBS</p>
          <ul className="mt-3 grid grid-cols-2 gap-px border border-hairline bg-hairline">
            {pages.map((p, i) => (
              <li key={p.href} className="mega-item bg-ground" style={stagger(i + 15)}>
                <Link href={p.href} className="block px-3 py-4 font-mono text-xs uppercase tracking-[0.12em] text-ink active:text-accent">{p.label}</Link>
              </li>
            ))}
          </ul>

          <div className="mega-item mt-8 flex flex-wrap items-center justify-between gap-4" style={stagger(20)}>
            <SocialLinks />
            <p className="text-sm text-muted">
              A product of <a href={site.company.url} className="font-mono font-bold uppercase tracking-[0.06em] text-ink">[ StackNothing ]</a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}

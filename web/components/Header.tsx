"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLabel, pillarKeys } from "@/lib/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const nav = [
  ...pillarKeys.map((k) => ({ href: `/category/${k}`, label: navLabel(k) })),
  { href: "/topics", label: "All topics" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const linkCls = (href: string) =>
    `flex h-full items-center px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
      pathname.startsWith(href)
        ? "text-accent"
        : "text-muted hover:text-ink"
    }`;

  return (
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-hairline bg-ground">
      <div className="container-site flex h-16 items-stretch justify-between gap-4">
        <div className="flex items-center"><Logo /></div>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex h-full items-stretch border-l border-hairline">
            {nav.map((n) => (
              <li key={n.href} className="border-r border-hairline">
                <Link href={n.href} className={linkCls(n.href)} aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-0">
          <Link
            href="/search"
            className="grid h-10 w-10 place-items-center text-muted hover:text-accent hover:text-ink"
            aria-label="Search articles"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center text-muted hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-hairline px-4 pb-4 lg:hidden">
          <ul className="grid border-t border-hairline">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={`h-12 border-b border-hairline ${linkCls(n.href)}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

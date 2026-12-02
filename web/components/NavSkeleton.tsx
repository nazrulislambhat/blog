"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArticleSkeleton, CardGridSkeleton, LoadingStatus, PageHeaderSkeleton } from "@/components/Skeleton";

/**
 * Skeleton shown between pages. A static export can't stream loading.tsx, so this watches in-site link clicks
 * instead: the current page is swapped at once for a skeleton shaped like the destination, and it stays until
 * the new page has arrived and at least MIN_MS has passed, so even prefetched (instant) switches show it.
 */
const BASE = "/blog";
const MIN_MS = 250;
const GIVE_UP_MS = 10000;
const NOT_ARTICLES = new Set(["", "about", "articles", "contact", "changelog", "search", "privacy-policy", "terms", "topics"]);

type Kind = "article" | "listing";

function kindOf(path: string): Kind {
  const rest = path.slice(BASE.length).replace(/^\/|\/$/g, "");
  return rest && !rest.includes("/") && !NOT_ARTICLES.has(rest) ? "article" : "listing";
}

export default function NavSkeleton({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [pending, setPending] = useState<Kind | null>(null);
  const timers = useRef<number[]>([]);
  const startedAt = useRef(0);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setPending(null);
  };

  // The new page has arrived: reveal it once the skeleton has been up for MIN_MS.
  useEffect(() => {
    const left = MIN_MS - (Date.now() - startedAt.current);
    if (left <= 0) return clear();
    const t = window.setTimeout(clear, left);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
      const norm = (p: string) => p.replace(/\/$/, "");
      if (norm(url.pathname) === norm(location.pathname)) return; // same page or in-page anchor
      const kind = kindOf(url.pathname);
      timers.current.forEach((t) => window.clearTimeout(t));
      startedAt.current = Date.now();
      setPending(kind);
      window.scrollTo({ top: 0 });
      timers.current = [window.setTimeout(() => setPending(null), GIVE_UP_MS)];
    };
    const onPop = () => clear();
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <>
      {pending && (
        <div>
          <LoadingStatus label={pending === "article" ? "Loading article" : "Loading page"} />
          {pending === "article" ? (
            <ArticleSkeleton />
          ) : (
            <>
              <PageHeaderSkeleton />
              <div className="container-site pt-12">
                <CardGridSkeleton />
              </div>
            </>
          )}
        </div>
      )}
      <div hidden={pending !== null}>{children}</div>
    </>
  );
}

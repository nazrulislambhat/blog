"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Props = {
  slot: string;
  /** Space reserved before the ad loads, so the page doesn't jump (CLS). */
  minHeight: number;
  format?: "auto" | "rectangle" | "vertical" | "horizontal";
  className?: string;
};

/** One AdSense display unit, labelled as an ad. Renders nothing until its slot id is set in lib/site.ts. */
export default function AdSlot({ slot, minHeight, format = "auto", className = "" }: Props) {
  const pathname = usePathname();

  useEffect(() => {
    if (!slot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or script not loaded: leave the reserved space empty */
    }
  }, [slot, pathname]);

  if (!site.adsense.client || !slot) return null;
  return (
    <aside aria-label="Advertisement" className={className}>
      <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted">Advertisement</p>
      <ins
        key={pathname}
        className="adsbygoogle block"
        style={{ display: "block", minHeight }}
        data-ad-client={site.adsense.client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}

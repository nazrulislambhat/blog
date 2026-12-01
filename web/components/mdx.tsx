import type { ReactNode } from "react";
import { withBase } from "@/lib/base";

/** A highlighted note inside a post. tone: note | warning | result. */
export function Callout({ tone = "note", title, children }: { tone?: "note" | "warning" | "result"; title?: string; children: ReactNode }) {
  const label = title ?? { note: "Note", warning: "Watch out", result: "Result" }[tone];
  const mark = { note: "bg-enter", warning: "bg-brand-red", result: "bg-brand-green" }[tone];
  return (
    <aside className="not-prose my-8 border border-hairline bg-surface px-5 py-4">
      <p className="label flex items-center gap-2">
        <span aria-hidden="true" className={`inline-block h-2 w-2 ${mark}`} />
        {label}
      </p>
      <div className="mt-2 text-[17px] leading-relaxed text-ink [&>p+p]:mt-3">{children}</div>
    </aside>
  );
}

/** One measured number, e.g. <Metric label="LCP" before="4.6 s" after="1.9 s" />. */
export function Metric({ label, before, after, note }: { label: string; before?: string; after: string; note?: string }) {
  return (
    <div className="border border-hairline p-5">
      <p className="label">{label}</p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3 font-mono">
        {before && <span className="text-lg text-muted line-through">{before}</span>}
        {before && <span className="text-muted">to</span>}
        <span className="text-3xl text-ink">{after}</span>
      </p>
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}
    </div>
  );
}

/** A row of Metric cards. */
export function Metrics({ children }: { children: ReactNode }) {
  return <div className="not-prose my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

/** An image or diagram with a caption. */
export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="not-prose my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase(src)} alt={alt} loading="lazy" decoding="async" className="w-full border border-hairline" />
      {caption && <figcaption className="label mt-3">{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = { Callout, Metric, Metrics, Figure };

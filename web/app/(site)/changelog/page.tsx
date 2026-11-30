import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { changelog, type ChangeType } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Everything that changed on fossnoobs.com: new how-tos, features, design updates and fixes, newest first.",
  alternates: { canonical: "/changelog" },
};

const typeLabel: Record<ChangeType, string> = {
  launch: "Launch",
  feature: "New",
  design: "Design",
  content: "Content",
  fix: "Fix",
  infra: "Under the hood",
};

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function Changelog() {
  return (
    <>
      <PageHeader
        eyebrow="~$ git log --oneline"
        title="Changelog"
        intro="What changed on fossnoobs.com, newest first. Corrections to individual articles are noted at the end of each article."
      />
      <div className="container-site">
        <ol className="relative mt-12 max-w-4xl border-l border-hairline">
          {changelog.map((c, i) => (
            <li key={`${c.date}-${i}`} className="relative pb-12 pl-8 md:pl-12">
              <span
                className={`absolute -left-[7px] top-1.5 h-[13px] w-[13px] border ${i === 0 ? "border-enter bg-enter" : "border-hairline bg-ground"}`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={c.date} className="label">{fmt(c.date)}</time>
                <span className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${c.type === "launch" ? "bg-enter text-black" : "border border-hairline text-accent"}`}>
                  {typeLabel[c.type]}
                </span>
              </div>
              <h2 className="mt-3 font-mono text-xl uppercase tracking-[0.04em] text-ink">{c.title}</h2>
              <ul className="mt-4 space-y-2 text-muted">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-3"><span className="font-mono text-accent" aria-hidden="true">+</span>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="max-w-4xl text-sm text-muted">
          Curious how it all works? See <Link href="/stack" className="text-accent underline underline-offset-4">how fossnoobs is built</Link>.
        </p>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getAllPosts } from "@/lib/posts";
import { categories, pillarKeys, topicKeys, type CategoryKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "All topics",
  description: "Every fossnoobs how-to section: command line, fixes, switching to Linux, apps, homelab and more.",
  alternates: { canonical: "/topics" },
};

function count(k: CategoryKey, all: ReturnType<typeof getAllPosts>) {
  const n = all.filter((p) => p.category === k).length;
  return n === 0 ? "coming soon" : `${n} how-to${n === 1 ? "" : "s"}`;
}

export default function TopicsPage() {
  const all = getAllPosts();
  return (
    <>
      <PageHeader eyebrow="$ ls ~/topics" title="All topics" intro="Every section is how-to first, and every command in it was tested before it was published." />
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-muted">Start here</h2>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillarKeys.map((k) => (
            <li key={k}>
              <Link href={`/category/${k}`} className="card-key group block h-full p-6 transition-[transform,border-color] duration-100 hover:-translate-y-0.5 hover:border-enter-deep motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">~/{k}</span>
                <span className="mt-2 block font-mono text-xl font-bold text-ink">{categories[k].label}</span>
                <span className="mt-2 block text-sm text-muted">{categories[k].blurb}</span>
                <span className="mt-4 block font-mono text-xs text-muted">{count(k, all)}</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-mono text-sm font-semibold uppercase tracking-wider text-muted">More topics</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topicKeys.map((k) => (
            <li key={k}>
              <Link href={`/category/${k}`} className="card-key block h-full p-5 hover:border-enter-deep">
                <span className="block font-mono font-bold text-ink">{categories[k].label}</span>
                <span className="mt-1 block text-sm text-muted">{categories[k].blurb}</span>
                <span className="mt-3 block font-mono text-xs text-muted">{count(k, all)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getAllPosts } from "@/lib/posts";
import { categories, pillarKeys, topicKeys, type CategoryKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "All topics",
  description: "Every topic on the StackNothing blog: JavaScript, TypeScript, React, Next.js, Node.js, CSS, architecture, accessibility and performance.",
  alternates: { canonical: "/topics" },
};

function count(k: CategoryKey, all: ReturnType<typeof getAllPosts>) {
  const n = all.filter((p) => p.category === k).length;
  return n === 0 ? "coming soon" : `${n} article${n === 1 ? "" : "s"}`;
}

export default function TopicsPage() {
  const all = getAllPosts();
  return (
    <>
      <PageHeader eyebrow="// Topics" title="All topics" intro="Three kinds of writing, across the languages and frameworks we use every day." />
      <div className="container-site pt-12">
        <h2 className="label">Start here</h2>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillarKeys.map((k) => (
            <li key={k}>
              <Link href={`/category/${k}`} className="card-flat group block h-full p-6 transition-[transform,border-color] duration-100 hover:-translate-y-0.5 hover:border-enter-deep motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="label text-accent">~/{k}</span>
                <span className="mt-2 block font-mono text-xl font-semibold text-ink">{categories[k].label}</span>
                <span className="mt-2 block text-sm text-muted">{categories[k].blurb}</span>
                <span className="mt-4 block font-mono text-xs text-muted">{count(k, all)}</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 label">More topics</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topicKeys.map((k) => (
            <li key={k}>
              <Link href={`/category/${k}`} className="card-flat block h-full p-5 hover:border-enter-deep">
                <span className="block font-mono font-semibold text-ink">{categories[k].label}</span>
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

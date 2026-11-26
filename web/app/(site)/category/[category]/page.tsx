import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { getAllPosts, toMeta } from "@/lib/posts";
import { categories, navLabel, pillarKeys, type CategoryKey } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).category as CategoryKey;
  const c = categories[key];
  if (!c) return {};
  const posts = getAllPosts().filter((p) => p.category === key);
  return {
    title: `${c.label}: Linux how-tos`,
    description: c.blurb,
    alternates: { canonical: `/category/${key}` },
    // Thin category pages stay out of the index until they have real content.
    robots: posts.length >= 3 ? undefined : { index: false, follow: true },
  };
}

export default async function CategoryPage({ params }: Props) {
  const key = (await params).category as CategoryKey;
  const c = categories[key];
  if (!c) notFound();
  const posts = getAllPosts().filter((p) => p.category === key).map(toMeta);
  const otherPillars = pillarKeys.filter((k) => k !== key);
  return (
    <>
      <PageHeader eyebrow={`$ cd ~/${key}`} title={c.label} intro={c.intro} />
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        {posts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}</div>
        ) : (
          <p className="card-key px-6 py-10 text-center font-mono text-muted">ls: no how-tos here yet. The first ones are being tested.</p>
        )}

        <section aria-labelledby="asks" className="mt-16">
          <h2 id="asks" className="font-mono text-sm font-semibold uppercase tracking-wider text-muted">Questions this section answers</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {c.asks.map((q) => (
              <li key={q} className="card-key px-4 py-3 font-mono text-sm text-ink">{q}</li>
            ))}
          </ul>
        </section>

        <nav aria-labelledby="more" className="mt-16">
          <h2 id="more" className="font-mono text-sm font-semibold uppercase tracking-wider text-muted">More how-tos</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {otherPillars.map((k) => (
              <li key={k}><Link href={`/category/${k}`} className="key">{navLabel(k)}</Link></li>
            ))}
            <li><Link href="/topics" className="key">All topics</Link></li>
          </ul>
        </nav>
      </div>
    </>
  );
}

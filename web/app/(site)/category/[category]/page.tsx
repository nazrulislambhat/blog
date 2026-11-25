import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { getAllPosts, toMeta } from "@/lib/posts";
import { categories, type CategoryKey } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).category as CategoryKey;
  const c = categories[key];
  if (!c) return {};
  return { title: c.label, description: c.blurb, alternates: { canonical: `/category/${key}` } };
}

export default async function CategoryPage({ params }: Props) {
  const key = (await params).category as CategoryKey;
  const c = categories[key];
  if (!c) notFound();
  const posts = getAllPosts().filter((p) => p.category === key).map(toMeta);
  return (
    <>
      <PageHeader eyebrow={`~$ cd ~/${key}`} title={c.label} intro={c.blurb} />
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        {posts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}</div>
        ) : (
          <p className="py-16 text-center font-mono text-slate-500">ls: no articles here yet. Check back soon.</p>
        )}
      </div>
    </>
  );
}

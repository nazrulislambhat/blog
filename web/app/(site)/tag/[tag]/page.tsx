import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags, tagSlug, toMeta } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).tag;
  const tag = getAllTags().find((x) => x.slug === slug);
  if (!tag) return {};
  // Thin tag pages are kept out of the index until they have a few posts.
  return { title: `#${tag.name}`, description: `Articles tagged ${tag.name} on the StackNothing blog.`, alternates: { canonical: `/tag/${slug}` }, robots: tag.count < 3 ? { index: false, follow: true } : undefined };
}

export default async function TagPage({ params }: Props) {
  const slug = (await params).tag;
  const tag = getAllTags().find((t) => t.slug === slug);
  if (!tag) notFound();
  const posts = getAllPosts().filter((p) => p.tags.some((t) => tagSlug(t) === slug)).map(toMeta);
  return (
    <>
      <PageHeader eyebrow={`~$ grep -r "${tag.name}"`} title={`#${tag.name}`} intro={`${posts.length} article${posts.length === 1 ? "" : "s"}`} />
      <div className="container-site pt-12">
        <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}
        </div>
      </div>
    </>
  );
}

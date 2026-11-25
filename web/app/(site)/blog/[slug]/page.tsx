import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyCode from "@/components/CopyCode";
import PostCard from "@/components/PostCard";
import ShareLinks from "@/components/ShareLinks";
import Toc from "@/components/Toc";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate, getAllPosts, getPost, getRelated, tagSlug, toMeta } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const images = post.thumbnail ? [{ url: post.thumbnail, width: 1200, height: 630, alt: post.thumbnailAlt }] : [];
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: post.author }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      section: post.categoryLabel,
      tags: post.tags,
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: images.map((i) => i.url) },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const html = await renderMarkdown(post.body);
  const related = getRelated(post).map(toMeta);
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.thumbnail ? `${site.url}${post.thumbnail}` : undefined,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author, url: `${site.url}/about` },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/favicon.svg` } },
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: post.categoryLabel, item: `${site.url}/category/${post.category}` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }} />
      <header className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 md:pt-14">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-brand-700 dark:hover:text-brand-400">home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/category/${post.category}`} className="hover:text-brand-700 dark:hover:text-brand-400">{post.category}</Link></li>
          </ol>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl md:leading-[1.1]">{post.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{post.description}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-slate-500">
          <span>By <Link href="/about" className="text-slate-700 underline-offset-4 hover:underline dark:text-slate-300">{post.author}</Link></span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        {post.thumbnail && (
          <div className="relative mt-8 aspect-[1200/630] overflow-hidden rounded-2xl border border-slate-200 bg-ink-850 dark:border-ink-700">
            <Image src={post.thumbnail} alt={post.thumbnailAlt} fill priority sizes="(min-width: 896px) 864px, 100vw" className="object-cover" />
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0">
          <div id="article-body" className="prose-fn mx-auto max-w-3xl pt-10" dangerouslySetInnerHTML={{ __html: html }} />
          <CopyCode />
          <footer className="mx-auto mt-12 max-w-3xl space-y-6 border-t border-slate-200 pt-8 dark:border-ink-700">
            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t}><Link href={`/tag/${tagSlug(t)}`} className="inline-block rounded-md bg-slate-200/70 px-3 py-1 font-mono text-sm text-slate-700 hover:text-brand-700 dark:bg-ink-800 dark:text-slate-300 dark:hover:text-brand-400">#{t}</Link></li>
                ))}
              </ul>
            )}
            <ShareLinks url={url} title={post.title} />
            <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-400">
              Spotted an error or an outdated command? <Link href="/contact" className="font-medium text-brand-700 underline underline-offset-4 dark:text-brand-400">Tell us</Link> and we&apos;ll fix it. Read how we research and test articles in our <Link href="/editorial-policy" className="font-medium text-brand-700 underline underline-offset-4 dark:text-brand-400">editorial policy</Link>.
            </p>
          </footer>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 pt-10"><Toc headings={post.headings} /></div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
          <h2 id="related-heading" className="mb-5 font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">Keep reading</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
    </article>
  );
}

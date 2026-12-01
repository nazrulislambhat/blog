import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyCode from "@/components/CopyCode";
import PostCard from "@/components/PostCard";
import ShareLinks from "@/components/ShareLinks";
import Toc from "@/components/Toc";
import { mdxComponents } from "@/components/mdx";
import { renderMdx } from "@/lib/mdx";
import { formatDate, getAllPosts, getPost, getRelated, tagSlug, toMeta } from "@/lib/posts";
import { absUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const images = [post.thumbnail ? { url: post.thumbnail, width: 1200, height: 630, alt: post.thumbnailAlt } : { url: site.ogImage, width: 1200, height: 630, alt: site.name }];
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
  const Content = await renderMdx(post.body);
  const related = getRelated(post).map(toMeta);
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.thumbnail ? absUrl(post.thumbnail) : undefined,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author, url: `${site.url}/about` },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png` } },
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
      <div className="container-site grid gap-x-12 pt-10 md:pt-14 lg:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden lg:block" aria-label="On this page">
          <div className="sticky top-24 pt-2"><Toc headings={post.headings} /></div>
        </aside>
        <div className="mx-auto w-full min-w-0 max-w-[780px]">
          <header>
            <nav aria-label="Breadcrumb" className="label">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-accent">home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={`/category/${post.category}`} className="hover:text-accent">{post.category}</Link></li>
              </ol>
            </nav>
            <h1 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl md:text-5xl md:leading-[1.1]">{post.title}</h1>
            <p className="mt-4 text-lg text-muted">{post.description}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-hairline py-3 label">
              <span>By <Link href="/about" className="text-ink underline-offset-4 hover:underline">{post.author}</Link></span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.testedOn && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 bg-enter px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg>
                    {post.testedOn}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
            {post.thumbnail && (
              <div className="relative mt-8 aspect-[1200/630] overflow-hidden border border-hairline bg-terminal">
                <Image src={post.thumbnail} alt={post.thumbnailAlt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 780px, 100vw" className="object-cover" />
              </div>
            )}
          </header>
          <div id="article-body" className="prose-fn pt-10">
            <Content components={mdxComponents} />
          </div>
          <CopyCode />
          <footer className="mt-12 space-y-6 border-t border-hairline pt-8">
            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t}><Link href={`/tag/${tagSlug(t)}`} className="inline-block border border-hairline px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:border-accent hover:text-accent">#{t}</Link></li>
                ))}
              </ul>
            )}
            <ShareLinks url={url} title={post.title} />
            <div className="flex flex-col gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ink">
                <span className="label block">Working on something similar?</span>
                <span className="mt-2 block">StackNothing audits, rebuilds and speeds up WordPress, Drupal and Next.js sites.</span>
              </p>
              <a href={site.company.url} className="btn-primary shrink-0">Talk to StackNothing ↗</a>
            </div>
          </footer>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-site mt-20">
          <h2 id="related-heading" className="mb-5 label">Keep reading</h2>
          <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post, featured = false, headingLevel = 3 }: { post: PostMeta; featured?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article
      className={`group relative flex flex-col overflow-hidden card-key transition-[transform,border-color] duration-100 hover:-translate-y-0.5 hover:border-enter-deep motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        featured ? "md:grid md:grid-cols-[1.25fr_1fr]" : ""
      }`}
    >
      {post.thumbnail && (
        <div className="relative aspect-[1200/630] overflow-hidden bg-terminal">
          <Image
            src={post.thumbnail}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 640px, 100vw" : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : "auto"}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">{post.categoryLabel}</p>
        <H className={`mt-2 font-bold tracking-tight text-ink ${featured ? "text-2xl md:text-3xl" : "text-lg"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </H>
        <p className={`mt-2 text-muted ${featured ? "" : "line-clamp-3 text-sm"}`}>{post.description}</p>
        <p className="mt-auto pt-4 font-mono text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}

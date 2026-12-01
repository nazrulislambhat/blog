import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";
import { withBase } from "@/lib/base";

export default function PostCard({ post, featured = false, headingLevel = 3 }: { post: PostMeta; featured?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article
      className={`group relative flex flex-col bg-ground transition-colors duration-150 hover:bg-surface/60 ${
 featured ? "md:grid md:grid-cols-[1.25fr_1fr]" : ""
 }`}
    >
      {post.thumbnail && (
        <div className={`relative aspect-[1200/630] overflow-hidden border-b border-hairline bg-terminal ${featured ? "md:border-b-0 md:border-r" : ""}`}>
          <Image
            src={withBase(post.thumbnail)}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 640px, 100vw" : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"}
            className="object-cover"
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : "auto"}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-5 pb-6 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <p className="label flex flex-wrap gap-x-4">
          <time dateTime={post.date}>{formatDate(post.date)}</time> <span className="text-accent">{post.categoryLabel}</span>
        </p>
        <H className={`mt-3 font-medium leading-snug tracking-tight text-ink group-hover:text-accent ${featured ? "text-2xl md:text-3xl" : "text-lg"}`}>
          <Link href={`/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </H>
        <p className={`mt-2 text-muted ${featured ? "" : "line-clamp-3 text-sm"}`}>{post.description}</p>
        <p className="label mt-auto flex flex-wrap gap-x-4 pt-5"><span>By StackNothing</span> <span>{post.readingMinutes} min read</span></p>
      </div>
    </article>
  );
}

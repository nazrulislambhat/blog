import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags, toMeta } from "@/lib/posts";
import { categories, site } from "@/lib/site";

export default function Home() {
  const posts = getAllPosts().map(toMeta);
  const [featured, ...rest] = posts;
  const tags = getAllTags().slice(0, 16);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-ink-700">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="font-mono text-sm text-slate-500">
            <span className="text-brand-700 dark:text-brand-400">~$</span> whoami
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            Linux &amp; open source, <span className="text-brand-600 dark:text-brand-400">explained for humans.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{site.description}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Browse topics">
            {Object.entries(categories).map(([k, c]) => (
              <li key={k}>
                <Link href={`/category/${k}`} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-300 dark:hover:text-brand-400">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {featured && (
          <section aria-labelledby="latest-heading" className="pt-14">
            <h2 id="latest-heading" className="mb-5 font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">Latest</h2>
            <PostCard post={featured} featured />
          </section>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="more-heading" className="pt-14">
            <div className="mb-5 flex items-end justify-between">
              <h2 id="more-heading" className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">More articles</h2>
              <Link href="/blog" className="text-sm font-medium text-brand-700 hover:underline dark:text-brand-400">All articles →</Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.slice(0, 9).map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}

        {!featured && <p className="py-20 text-center text-slate-500">First articles are on the way.</p>}

        {tags.length > 0 && (
          <section aria-labelledby="tags-heading" className="pt-16">
            <h2 id="tags-heading" className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">Popular tags</h2>
            <ul className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tag/${t.slug}`} className="inline-block rounded-md bg-slate-200/70 px-3 py-1 font-mono text-sm text-slate-700 hover:bg-brand-100 hover:text-brand-800 dark:bg-ink-800 dark:text-slate-300 dark:hover:bg-brand-500/15 dark:hover:text-brand-300">
                    #{t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

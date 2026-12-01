import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags, toMeta } from "@/lib/posts";
import { navLabel, pillarKeys, site } from "@/lib/site";

const roadmap = [
  {
    title: "MDX documentation pipelines",
    body: "How we write, version and ship technical docs as MDX next to the code: components, code highlighting and checks in CI.",
  },
  {
    title: "WooCommerce & Drupal cache diagnostics",
    body: "Breakdowns of real cache misses: page cache, object cache, CDN and the cookies and headers that quietly bypass them.",
  },
  {
    title: "Frontend architecture at scale",
    body: "Component systems, rendering strategies and build setups that keep large frontends fast as they grow.",
  },
];

export default function Home() {
  const posts = getAllPosts().map(toMeta);
  const [featured, ...rest] = posts;
  const tags = getAllTags().slice(0, 16);

  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline">
        <div className="bg-grid absolute inset-0 hidden md:block [mask-image:linear-gradient(to_right,transparent_35%,black_90%)]" aria-hidden="true" />
        <div className="container-site relative py-16 md:py-24">
          <p className="label text-accent">Phase 02 // Knowledge sharing</p>
          <h1 className="mt-5 max-w-5xl font-mono text-4xl font-bold uppercase leading-[1.05] tracking-[0.01em] text-ink sm:text-5xl md:text-7xl">
            How fast sites <span className="text-accent">actually</span> get built.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{site.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {featured && (
              <Link href={`/blog/${featured.slug}`} className="btn-primary">
                Read the latest
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 5v7a3 3 0 0 1-3 3H5" /><path d="m9 11-4 4 4 4" /></svg>
              </Link>
            )}
            <Link href="/blog" className="btn py-3">Browse all writing</Link>
          </div>
          <ul className="mt-12 flex flex-wrap border-l border-t border-hairline" aria-label="Browse topics">
            {pillarKeys.map((k) => (
              <li key={k} className="border-b border-r border-hairline">
                <Link href={`/category/${k}`} className="label block px-4 py-3 text-ink hover:text-accent">
                  {navLabel(k)}
                </Link>
              </li>
            ))}
            <li className="border-b border-r border-hairline">
              <Link href="/topics" className="label block px-4 py-3 text-accent">All topics →</Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="container-site">
        {featured && (
          <section aria-labelledby="latest-heading" className="pt-14">
            <h2 id="latest-heading" className="mb-5 label">Latest</h2>
            <div className="grid-cells"><PostCard post={featured} featured /></div>
          </section>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="more-heading" className="pt-14">
            <div className="mb-5 flex items-end justify-between">
              <h2 id="more-heading" className="label">More articles</h2>
              <Link href="/blog" className="label text-accent hover:underline">All articles →</Link>
            </div>
            <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {rest.slice(0, 9).map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}

        {!featured && <p className="py-20 text-center text-muted">First articles are on the way.</p>}

        <section aria-labelledby="roadmap-heading" className="pt-16">
          <h2 id="roadmap-heading" className="mb-5 label">On the roadmap</h2>
          <ul className="grid-cells md:grid-cols-3">
            {roadmap.map((r) => (
              <li key={r.title} className="card-flat p-6">
                <p className="label text-accent">⏳ In progress</p>
                <h3 className="mt-3 font-mono text-lg font-bold uppercase leading-snug tracking-[0.02em] text-ink">{r.title}</h3>
                <p className="mt-3 text-sm text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {tags.length > 0 && (
          <section aria-labelledby="tags-heading" className="pt-16">
            <h2 id="tags-heading" className="mb-4 label">Popular tags</h2>
            <ul className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tag/${t.slug}`} className="inline-block border border-hairline px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:border-accent hover:text-accent">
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

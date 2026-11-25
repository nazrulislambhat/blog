"use client";
import { useMemo, useState } from "react";
import PostCard from "./PostCard";
import type { PostMeta } from "@/lib/posts";

export default function SearchClient({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return posts;
    return posts.filter((p) => {
      const hay = [p.title, p.description, p.categoryLabel, ...p.tags].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [q, posts]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <label htmlFor="q" className="sr-only">Search articles</label>
      <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 focus-within:border-brand-500 dark:border-ink-700 dark:bg-ink-800">
        <span className="font-mono text-brand-600 dark:text-brand-400" aria-hidden="true">$</span>
        <input
          id="q"
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try: netstat, firewall, ubuntu…"
          className="h-14 w-full bg-transparent font-mono text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
        />
      </div>
      <p className="mt-4 font-mono text-sm text-slate-500" role="status" aria-live="polite">
        {results.length} result{results.length === 1 ? "" : "s"}
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import { getAllPosts, toMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "All articles",
  description: "Every Linux tutorial, command-line guide and open source app pick on fossnoobs.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts().map(toMeta);
  return (
    <>
      <PageHeader eyebrow="~$ ls ~/articles" title="All articles" intro={`${posts.length} article${posts.length === 1 ? "" : "s"} and counting.`} />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}
      </div>
    </>
  );
}

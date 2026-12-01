import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import { getAllPosts, toMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "All writing",
  description: "Every StackNothing deep dive, case study and performance article on JavaScript, TypeScript, React, Next.js and modern CSS.",
  alternates: { canonical: "/articles" },
};

export default function BlogIndex() {
  const posts = getAllPosts().map(toMeta);
  return (
    <>
      <PageHeader eyebrow="// Writing" title="All writing" intro={`${posts.length} article${posts.length === 1 ? "" : "s"} so far: deep dives into languages and frameworks, case studies and performance write-ups.`} />
      <div className="container-site pt-12">
        <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}
        </div>
      </div>
    </>
  );
}

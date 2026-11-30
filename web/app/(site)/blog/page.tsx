import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import AdSlot from "@/components/AdSlot";
import { site } from "@/lib/site";
import { getAllPosts, toMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "All how-tos",
  description: "Every tested Linux how-to on FossNoobs: command line, fixes for common errors, switching to Linux and more.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts().map(toMeta);
  return (
    <>
      <PageHeader eyebrow="$ ls ~/how-tos" title="All how-tos" intro={`${posts.length} tested how-to${posts.length === 1 ? "" : "s"} and counting. Every command was run before it was published.`} />
      <div className="container-site pt-12">
        <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => <PostCard key={p.slug} post={p} headingLevel={2} />)}
        </div>
      </div>
      <div className="container-site">
        <AdSlot slot={site.adsense.slots.listing} minHeight={250} className="mt-12" />
      </div>
    </>
  );
}

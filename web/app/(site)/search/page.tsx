import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SearchClient from "@/components/SearchClient";
import { getAllPosts, toMeta } from "@/lib/posts";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: true }, alternates: { canonical: "/search" } };

export default function SearchPage() {
  const posts = getAllPosts().map(toMeta);
  return (
    <>
      <PageHeader eyebrow="~$ find . -name" title="Search articles" />
      <SearchClient posts={posts} />
    </>
  );
}

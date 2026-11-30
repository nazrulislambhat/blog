import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const latest = getAllPosts()
    .slice(0, 3)
    .map(({ slug, title, categoryLabel, readingMinutes }) => ({ slug, title, categoryLabel, readingMinutes }));
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-enter focus:px-4 focus:py-2 focus:font-semibold focus:text-black">
        Skip to content
      </a>
      <Header latest={latest} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

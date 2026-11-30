export default function Prose({ children }: { children: React.ReactNode }) {
  // Same 1440px container as every page; the text itself keeps a readable line length.
  return (
    <div className="container-site py-12">
      <div className="prose-fn max-w-3xl">{children}</div>
    </div>
  );
}

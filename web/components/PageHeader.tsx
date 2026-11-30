export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b border-hairline">
      <div className="bg-grid absolute inset-0 hidden md:block [mask-image:linear-gradient(to_right,transparent_45%,black_95%)]" aria-hidden="true" />
      <div className="container-site relative py-14 md:py-20">
        <p className="label text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-mono text-4xl font-normal uppercase tracking-[0.04em] text-ink md:text-6xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl text-lg text-muted">{intro}</div>}
      </div>
    </div>
  );
}

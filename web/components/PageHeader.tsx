export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b-2 border-hairline">
      <div className="bg-keys absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <p className="font-mono text-sm text-accent">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-mono text-4xl font-bold tracking-tight text-ink md:text-5xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl text-lg text-muted">{intro}</div>}
      </div>
    </div>
  );
}

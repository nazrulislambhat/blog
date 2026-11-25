export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b border-slate-200 dark:border-ink-700">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <p className="font-mono text-sm text-brand-700 dark:text-brand-400">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{intro}</div>}
      </div>
    </div>
  );
}

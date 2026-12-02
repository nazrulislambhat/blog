/**
 * Loading placeholders shown while the next page loads (components/NavSkeleton.tsx).
 * Static blocks only: no shimmer or pulsing, per docs/DESIGN-RULES.md (rule 10).
 */
export function Bar({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block bg-hairline/70 ${className}`} />;
}

/** Announces the loading state to screen readers once. */
export function LoadingStatus({ label = "Loading page" }: { label?: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="border-b border-hairline">
      <div className="container-site py-14 md:py-20">
        <Bar className="h-3 w-28" />
        <Bar className="mt-6 h-10 w-3/4 max-w-2xl md:h-14" />
        <Bar className="mt-6 h-4 w-full max-w-xl" />
        <Bar className="mt-3 h-4 w-2/3 max-w-md" />
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card-flat flex flex-col">
      <Bar className="aspect-[1200/630] w-full" />
      <div className="flex flex-1 flex-col p-5">
        <Bar className="h-3 w-32" />
        <Bar className="mt-4 h-5 w-11/12" />
        <Bar className="mt-2 h-5 w-3/4" />
        <Bar className="mt-4 h-3 w-full" />
        <Bar className="mt-2 h-3 w-5/6" />
        <Bar className="mt-6 h-3 w-24" />
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid-cells sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="container-site grid gap-x-12 pt-10 md:pt-14 lg:grid-cols-[200px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <Bar className="h-3 w-24" />
        {Array.from({ length: 6 }, (_, i) => (
          <Bar key={i} className={`mt-4 h-3 ${i % 2 ? "w-28" : "w-36"}`} />
        ))}
      </aside>
      <div className="min-w-0">
        <Bar className="h-3 w-40" />
        <Bar className="mt-6 h-9 w-full md:h-11" />
        <Bar className="mt-3 h-9 w-2/3 md:h-11" />
        <Bar className="mt-6 h-4 w-full" />
        <Bar className="mt-3 h-4 w-4/5" />
        <div className="mt-8 border-y border-hairline py-3">
          <Bar className="h-3 w-64 max-w-full" />
        </div>
        <Bar className="mt-10 aspect-[1200/630] w-full" />
        <div className="mt-10 max-w-3xl space-y-3">
          {["w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-2/3"].map((w, i) => (
            <Bar key={i} className={`h-4 ${w}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

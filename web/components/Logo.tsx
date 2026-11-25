import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-1 font-mono text-lg font-bold tracking-tight" aria-label="fossnoobs home">
      <span className="text-brand-600 dark:text-brand-400" aria-hidden="true">~$</span>
      <span className="text-slate-900 dark:text-slate-50">fossnoobs</span>
      <span className="cursor ml-0.5 inline-block h-5 w-2.5 translate-y-px bg-brand-500" aria-hidden="true" />
    </Link>
  );
}

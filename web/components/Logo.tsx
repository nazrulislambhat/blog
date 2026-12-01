import Link from "next/link";

/** The StackNothing typographic wordmark ("[ STACKNOTHING ]", Space Mono Bold) with a /BLOG suffix. */
export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const text = { sm: "text-sm", md: "text-base", lg: "text-2xl" }[size];
  return (
    <Link href="/" className={`inline-flex shrink-0 items-baseline gap-2 font-mono font-bold uppercase ${text} tracking-[0.04em] text-ink`} aria-label="StackNothing Blog home">
      <span aria-hidden="true">[ STACKNOTHING ]</span>
      <span aria-hidden="true" className="text-accent">/blog</span>
    </Link>
  );
}

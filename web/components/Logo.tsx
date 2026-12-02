import Link from "next/link";

/**
 * The StackNothing typographic wordmark ("[ STACKNOTHING ]", Space Mono Bold) with a /BLOG suffix.
 * On very narrow phones (under 350px) it falls back to the "[SN]" monogram so the header never overlaps.
 */
export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const text = { sm: "text-sm", md: "text-[13px] sm:text-base", lg: "text-2xl" }[size];
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap font-mono font-bold uppercase sm:gap-2 ${text} tracking-[0.04em] text-ink`}
      aria-label="StackNothing Blog home"
    >
      <span aria-hidden="true" className="min-[350px]:hidden">[SN]</span>
      <span aria-hidden="true" className="hidden min-[350px]:inline">[ STACKNOTHING ]</span>
      <span aria-hidden="true" className="text-accent">/blog</span>
    </Link>
  );
}

import Link from "next/link";

/** Brand lockup from brand/assets/01-logo: light-theme and dark-theme files, swapped by the .dark class. */
export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = { sm: "h-8", md: "h-9", lg: "h-14" }[size];
  return (
    <Link href="/" className="inline-flex shrink-0 items-center rounded-lg" aria-label="fossnoobs home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/fossnoobs-logo-light.svg" alt="" width={538} height={120} className={`${h} w-auto dark:hidden`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/fossnoobs-logo-dark.svg" alt="" width={538} height={120} className={`${h} hidden w-auto dark:block`} />
    </Link>
  );
}

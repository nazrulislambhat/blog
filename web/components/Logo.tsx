import Link from "next/link";

/** Flat lockup from brand/assets/01-logo (green mark + FOSSNOOBS), light/dark files swapped by the .dark class.
 *  Bump `?v=` whenever the logo files change, so browsers holding the old file fetch the new one. */
export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = { sm: "h-6", md: "h-7", lg: "h-10" }[size];
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="fossnoobs home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/fossnoobs-logo-light.svg?v=flat2" alt="" width={651} height={120} className={`${h} w-auto dark:hidden`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/fossnoobs-logo-dark.svg?v=flat2" alt="" width={651} height={120} className={`${h} hidden w-auto dark:block`} />
    </Link>
  );
}

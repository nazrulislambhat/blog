import Link from "next/link";
import { site } from "@/lib/site";

type Props = { variant?: "card" | "inline"; heading?: string; className?: string };

/**
 * Email sign-up that posts straight to Kit: a plain HTML form, so it works without JavaScript and needs no server.
 * Kit sends the confirmation (incentive) email with the cheat sheet, then redirects to /newsletter/thanks
 * (set that as the form's success URL in Kit). Renders nothing until site.newsletter.formId is set.
 */
export default function NewsletterSignup({ variant = "card", heading = "Get the Linux cheat sheet", className = "" }: Props) {
  const id = site.newsletter.formId;
  if (!id) return null;
  const inputId = `nl-email-${variant}`;
  return (
    <section aria-labelledby={`${inputId}-h`} className={variant === "card" ? `card-key p-6 sm:p-8 ${className}` : className}>
      <h2 id={`${inputId}-h`} className="font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink">{heading}</h2>
      <p className="mt-2 max-w-xl text-muted">
        A free 2-page PDF of the commands people use most, every one tested. Then one email a week with new tested how-tos.
        Unsubscribe any time.
      </p>
      <form action={`https://app.kit.com/forms/${id}/subscriptions`} method="post" className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">Email address</label>
        <input
          id={inputId}
          type="email"
          name="email_address"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 border border-key-edge bg-surface px-4 py-3 text-ink placeholder:text-muted"
        />
        <button type="submit" className="btn-primary shrink-0">Send it</button>
      </form>
      <p className="mt-3 text-xs text-muted">
        We use Kit to send emails. See our <Link href="/privacy-policy" className="underline underline-offset-4">privacy policy</Link>.
      </p>
    </section>
  );
}

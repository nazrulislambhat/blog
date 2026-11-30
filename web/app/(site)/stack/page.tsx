import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How fossnoobs is built: the tech stack",
  description:
    "The full stack behind fossnoobs.com: Next.js static site on Cloudflare Pages, Sanity CMS, GitHub Actions, a recorded Ubuntu test lab and automated quality checks.",
  alternates: { canonical: "/stack" },
};

const h2 = "font-mono text-2xl font-normal uppercase tracking-[0.04em] text-ink md:text-3xl";
const h3 = "font-mono text-sm uppercase tracking-[0.1em] text-ink";

const flow = [
  { k: "Test", title: "Ubuntu 24.04 lab", body: "Every command runs on a clean system; the whole session is recorded." },
  { k: "Write", title: "Sanity Studio", body: "The how-to is written around the recorded output and published." },
  { k: "Trigger", title: "Webhook", body: "Publishing pings GitHub, which starts a build within seconds." },
  { k: "Build", title: "GitHub Actions", body: "Pulls posts, builds the site, checks every link." },
  { k: "Serve", title: "Cloudflare Pages", body: "Static files from Cloudflare's network, close to every reader." },
];

const stack = [
  ["Framework", "Next.js 16 + React 19", "Pages, routing, metadata; exported as plain static HTML"],
  ["Styling", "Tailwind CSS 4", "The flat design system: five colours, hairlines, uppercase mono labels"],
  ["Fonts", "IBM Plex Sans + Mono", "Self-hosted and trimmed to the characters used, about 150 KB in total"],
  ["Content", "Sanity (free plan)", "Where articles are written, edited and published"],
  ["Markdown", "unified, remark, rehype", "Turns article Markdown into HTML; headings, tables, safe links"],
  ["Code blocks", "rehype-pretty-code (Shiki)", "Syntax highlighting with a palette-only theme"],
  ["Hosting", "Cloudflare Pages", "Serves the static site; security and cache headers"],
  ["DNS & email", "Cloudflare DNS + Email Routing", "Domain, and hello@ / partners@ forwarding"],
  ["Builds", "GitHub Actions", "Deploys, pull-request checks, the Studio and the social pipeline"],
  ["Test lab", "debootstrap + Linux namespaces", "A clean Ubuntu 24.04 system for running and recording commands"],
  ["Images", "Playwright + HTML templates", "Thumbnails, terminal screenshots, cheat sheets and the PDF"],
  ["Quality", "Lighthouse CI, TypeScript, custom checks", "Blocks changes that break links, accessibility, SEO or speed"],
  ["Newsletter", "Kit", "Sign-ups and the weekly email"],
  ["Ads", "Google AdSense", "Labelled ad slots; consent message for EU/UK visitors"],
  ["Social", "Buffer + a weekly job", "Queues the daily tip to Instagram, X and YouTube"],
];

const checks = [
  { title: "Types", body: "TypeScript compiles the whole site with no errors." },
  { title: "Topics", body: "The Studio's topic list matches the site's, so no article lands in a section that doesn't exist." },
  { title: "Tested output", body: "Every output block in every article is matched line by line against the recorded test sessions." },
  { title: "Links", body: "Every internal link and image in the built site must point at a real file. Also runs before every deploy." },
  { title: "Lighthouse", body: "Four key pages on a simulated phone: accessibility must be 100, SEO at least 95, performance at least 80." },
];

export default function Stack() {
  return (
    <>
      <PageHeader
        eyebrow="~$ cat /etc/fossnoobs/stack"
        title="How fossnoobs is built"
        intro="What runs this site, how an article goes from a test machine to your screen, and the checks that stop broken commands from being published."
      />
      <div className="container-site">
        <section className="pt-14" aria-labelledby="flow">
          <h2 id="flow" className={h2}>From terminal to your screen</h2>
          <ol className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-5">
            {flow.map((f, i) => (
              <li key={f.k} className="relative bg-ground p-6">
                <p className="label text-accent">{String(i + 1).padStart(2, "0")} · {f.k}</p>
                <h3 className={`${h3} mt-3`}>{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.body}</p>
                {i < flow.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center bg-enter font-mono text-xs text-black md:grid" aria-hidden="true">→</span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">Publishing to live usually takes 2–3 minutes. Nothing goes out without a person pressing Publish.</p>
        </section>

        <section className="pt-20" aria-labelledby="table">
          <h2 id="table" className={h2}>The stack</h2>
          <div className="mt-8 overflow-x-auto border border-hairline">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface">
                <tr>
                  {["Layer", "Tool", "What it does"].map((t) => (
                    <th key={t} scope="col" className="label px-5 py-3 font-medium">{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stack.map(([layer, tool, what]) => (
                  <tr key={layer} className="border-t border-hairline">
                    <th scope="row" className="label px-5 py-3 font-medium text-accent">{layer}</th>
                    <td className="px-5 py-3 font-mono text-ink">{tool}</td>
                    <td className="px-5 py-3 text-muted">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-5 pt-20 lg:grid-cols-2" aria-label="How each part works">
          <article className="border border-hairline p-6 md:p-8">
            <p className="label text-accent">The test lab</p>
            <h2 className={`${h2} mt-3 md:text-2xl`}>How &quot;tested&quot; works</h2>
            <div className="mt-5 space-y-4 text-muted">
              <p>
                A minimal <strong className="text-ink">Ubuntu 24.04</strong> system is built from scratch with <code className="font-mono text-ink">debootstrap</code> and
                started inside its own Linux namespaces, so commands like <code className="font-mono text-ink">kill</code> or <code className="font-mono text-ink">apt</code> act on
                the test system, never on the machine around it.
              </p>
              <p>
                A small driver types each command into a real terminal, numbers every prompt and records the exit status, so the
                transcript shows exactly what you would see, errors included.
              </p>
              <p>
                Before an article ships, a checker compares every output block on the page with those transcripts. A line that
                wasn&apos;t in a real session fails the check, and the article isn&apos;t published until it matches.
              </p>
            </div>
          </article>

          <article className="border border-hairline p-6 md:p-8">
            <p className="label text-accent">Content</p>
            <h2 className={`${h2} mt-3 md:text-2xl`}>Writing and publishing</h2>
            <div className="mt-5 space-y-4 text-muted">
              <p>
                Articles are written in <strong className="text-ink">Sanity Studio</strong> in Markdown, with fields for the category, the
                &quot;Tested on&quot; version and the thumbnail. The Studio warns about missing fields and over-long titles before you can publish.
              </p>
              <p>
                Pressing <strong className="text-ink">Publish</strong> fires a webhook to GitHub. The build pulls every published article from
                Sanity, turns it into static pages, and deploys. Drafts never leave the Studio.
              </p>
              <p>
                Because the site is plain HTML at the edge, there is no server or database for a reader&apos;s request to wait on.
              </p>
            </div>
          </article>

          <article className="border border-hairline p-6 md:p-8">
            <p className="label text-accent">Images</p>
            <h2 className={`${h2} mt-3 md:text-2xl`}>Generated, not stock</h2>
            <div className="mt-5 space-y-4 text-muted">
              <p>
                Thumbnails, terminal screenshots and cheat sheets are HTML templates rendered to images by a headless browser
                (Playwright). Terminal screenshots are drawn from the same recorded sessions, so a picture can&apos;t show output the
                test didn&apos;t produce.
              </p>
              <p>
                Every image uses only the five brand colours. Image addresses include a fingerprint of the file, so when an image
                is redrawn your browser fetches the new one instead of an old copy.
              </p>
            </div>
          </article>

          <article className="border border-hairline p-6 md:p-8">
            <p className="label text-accent">Speed &amp; access</p>
            <h2 className={`${h2} mt-3 md:text-2xl`}>Fast and accessible by default</h2>
            <div className="mt-5 space-y-4 text-muted">
              <p>
                Pages are pre-built, fonts are trimmed to the characters used, and article images load lazily. Light and dark themes
                both meet WCAG AA contrast; the dark theme is the default.
              </p>
              <p>
                In the last automated check (30 Nov 2026), four key pages scored <strong className="text-ink">100</strong> for accessibility and SEO,
                and 88–97 for performance on a simulated phone.
              </p>
            </div>
          </article>
        </section>

        <section className="pt-20" aria-labelledby="checks">
          <h2 id="checks" className={h2}>Checks on every change</h2>
          <p className="mt-3 max-w-3xl text-muted">Any change to the site goes through a pull request, and these run automatically. If one fails, the change can&apos;t ship.</p>
          <ol className="mt-8 grid gap-5 md:grid-cols-5">
            {checks.map((c, i) => (
              <li key={c.title} className="border border-hairline p-5">
                <p className="font-mono text-2xl text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className={`${h3} mt-3`}>{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-5 pt-20 lg:grid-cols-3" aria-label="Automation, AI and cost">
          <div className="border border-hairline p-6">
            <h2 className={h3}>Social automation</h2>
            <p className="mt-3 text-sm text-muted">
              A weekly job picks seven tips, tests each command, renders the carousel, Short and X image, and queues one a day in
              Buffer for Instagram, X and YouTube. Each tip&apos;s output comes from a real test run, like the articles.
            </p>
          </div>
          <div className="border border-hairline p-6">
            <h2 className={h3}>Where AI fits</h2>
            <p className="mt-3 text-sm text-muted">
              AI (Claude) helps with research, drafting and building the site itself. It never decides what&apos;s true:
              commands are run, outputs are checked, and a person approves each article. More in the{" "}
              <Link href="/editorial-policy" className="text-accent underline underline-offset-4">editorial policy</Link>.
            </p>
          </div>
          <div className="border border-hairline p-6">
            <h2 className={h3}>What it costs to run</h2>
            <p className="mt-3 text-sm text-muted">
              Hosting, the CMS, builds, email forwarding and the newsletter all run on free plans. The yearly domain renewal is the
              only fixed bill. Ads and sponsorships cover the time it takes to test and write.
            </p>
          </div>
        </section>

        <p className="mt-16 text-sm text-muted">
          fossnoobs is built and run by <a href={site.company.url} className="text-accent underline underline-offset-4">{site.company.name}</a>.
          See what&apos;s changed recently in the <Link href="/changelog" className="text-accent underline underline-offset-4">changelog</Link>.
        </p>
      </div>
    </>
  );
}

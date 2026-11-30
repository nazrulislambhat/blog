# fossnoobs

**Linux how-tos, tested for humans.** Source for fossnoobs.com, its brand system and (soon) its content pipeline.

![fossnoobs](brand/assets/01-logo/fossnoobs-logo-light.svg)

| Folder | What's in it |
| --- | --- |
| [`web/`](web/) | The site: Next.js 16, React 19, Tailwind 4. Blog, legal and advertise pages, SEO, RSS. Content is Markdown in `content/posts`, synced from Sanity before each build |
| [`studio/`](studio/) | Sanity Studio (fossnoobs.sanity.studio): where how-tos are written and published |
| [`tools/lab/`](tools/lab/) | The test harness: runs every command on a clean Ubuntu system and checks article output against the transcripts |
| [`brand/`](brand/) | The brand system: [`BRAND.md`](brand/BRAND.md) (brand book), [`tokens.json`](brand/tokens.json) (colours, type, spacing, radius), fonts, and the 4K asset pack in `assets/` |
| [`brand/tools/`](brand/tools/) | Python scripts that generate the logos and render the wallpapers, headers and social templates |
| [`pipeline/`](pipeline/) | Weekly social tips (M2): idea queue, Claude prompt, Docker command tests, carousel/X/Short renderer, Buffer queue, Telegram + email alerts. See [`pipeline/README.md`](pipeline/README.md) |
| [`docs/PLAN.md`](docs/PLAN.md) | The master plan: strategy, stack, content model, automation, social, monetisation, budget, roadmap |
| [`docs/MILESTONES.md`](docs/MILESTONES.md) | Step-by-step build milestones M0–M9, with how to build each and how to check it's done |

Every milestone and how to build it is in [`docs/MILESTONES.md`](docs/MILESTONES.md).

## Run the site

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

## Regenerate brand assets

```bash
cd brand/tools
pip install fonttools brotli playwright && playwright install chromium
python3 render.py
```

Running cost target: $0 a month. See the plan for how.

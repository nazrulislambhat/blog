# Design & copy rules — StackNothing and blog.stacknothing.com

Twenty patterns that make a page look machine-made, and the rule that replaces each one.
They apply to stacknothing.com, blog.stacknothing.com, and everything the publishing bot writes
(articles and X / LinkedIn / Instagram posts).

**How they're enforced**

- `web/scripts/check-design.mjs` runs in CI, before every deploy, and on every bot draft. A violation fails the build.
- An intentional exception needs a marker on the same line or the line above: `design-allow: <rule number> <reason>`
  (in JSX: `{/* design-allow: 1 external link */}`). Exceptions are reviewed like any other code.
- Rules marked *review* can't be checked by a script; they're part of the bot's drafting prompt and of code review.

**Brand exceptions (decided, not slop)**

- Uppercase mono labels ("eyebrows") are part of the StackNothing brutalist style and stay.
- ↗ marks a link that opens in a new tab. It's the only arrow allowed on links and buttons.

| # | Slop pattern | Rule | Check |
|---|---|---|---|
| 1 | Arrows on every button and link | No →, ←, ↵, », chevron-right/left on buttons, links or cards. Allowed: ↗ on links that open a new tab; ← / → in pagination; a down chevron on a menu toggle. | CI |
| 2 | Little dots between words | No `·`, `•`, `&middot;` anywhere in UI, metadata, articles or social posts. Use a flex gap or a real list. | CI |
| 3 | Eyebrows on every heading | **Brand exception.** Uppercase mono labels are allowed. Keep them short and factual (a category, a section name), never a slogan. | review |
| 4 | Gradient text and glowing blobs | No `bg-clip-text` / transparent gradient text, no blurred colour blobs. Solid brand colours only. | CI |
| 5 | One italic word in the headline | Headings use one weight and one style. No `<em>`, `<i>` or `italic` in headings or UI copy. | CI |
| 6 | Sparkle icons | Banned everywhere: ✨, `Sparkles`, star-burst "AI" badges. | CI |
| 7 | Emoji as bullets or status icons | No emoji in UI copy or as list bullets in articles and social posts. Words or real icons only. | CI |
| 8 | Buzzwords | Banned: seamless, supercharge, unlock, unleash, effortless, elevate, empower, game-changing, revolutionise, cutting-edge, next-level. Say what the thing does. | CI |
| 9 | Numbered sections | No 01 / 02 / 03 labels. Numbers only for steps that must happen in that order, written as an ordered list. | CI |
| 10 | Pulsing dots and looping motion | No animation that loops forever (`animate-pulse`, `ping`, `bounce`, blinking cursors, `infinite`). Only for a genuinely live connection. Every animation respects `prefers-reduced-motion`. | CI |
| 11 | Fake social proof | No "Trusted by", "Loved by", logo walls or testimonials unless they're real, named and permitted. | CI + review |
| 12 | Glass cards and soft-UI | No `backdrop-blur` cards, `rounded-2xl`+ corners, pill shapes or large drop shadows. StackNothing is square, bordered and flat. | CI |
| 13 | Coloured left borders | No border thicker than 1px on a single side. Callouts use a full 1px border, a label and a background tint. | CI |
| 14 | Three icon cards in a row | At most one 3-column feature grid per page. Use lists, split layouts or one wide highlight instead. Post listings are exempt. | CI |
| 15 | Pills above the headline | Nothing pill-shaped above an `<h1>`. The headline leads. | CI (via 12) |
| 16 | The word "real" | Banned in UI copy and social posts ("real results", "real work"). Name the specific thing. In articles, only to contrast with simulated or mocked. | CI (UI, social) + review (articles) |
| 17 | Made-up stats | Every number is sourced and says how it was measured. No percentages or "10k+" style claims in UI copy. | CI (UI) + review |
| 18 | Two-word sentences | No headline or post built from fragments ("Fast. Simple. Powerful."). Write whole sentences. | CI |
| 19 | Sections fading in on scroll | Content is readable on load. No scroll-triggered fade-ins or word-by-word reveals. Zero layout shift. | CI |
| 20 | Dithering and grain | No dither, grain or noise overlays. Crisp type, flat colour, clean lines. | CI |

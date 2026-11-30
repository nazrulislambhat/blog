# fossnoobs

**Linux how-tos, tested for humans.** fossnoobs teaches Linux one tested command at a time. The brand is the Enter key: an orange square with a black return arrow that says "run it, it works". The look is flat and technical: black ground, blue hairline grids, uppercase monospace labels, no shadows or 3D, and one orange that means "go".

![fossnoobs logo](assets/01-logo/fossnoobs-logo-light.svg)

## Positioning and voice

- **Who it's for:** Windows and macOS switchers, CS students, junior developers and homelab tinkerers. They know what a terminal is but not which flags to use.
- **Promise:** every how-to is run on a real system, shows real output, says which version it was tested on ("Tested on Ubuntu 24.04, Nov 2026") and covers what to do when it breaks.
- **Voice:** a patient friend at the next desk. Use "you" and "we" and contractions. Lead with the answer, then explain. One idea per sentence. Explain every flag the first time it appears.
- **Never:** "simply", "just", "obviously", hype words ("ultimate", "insane"), or jokes that punch down at beginners.
- **Name:** always lowercase **fossnoobs**, even at the start of a sentence. The handle is @fossnoobs everywhere; the site is fossnoobs.com.
- **Byline:** "By fossnoobs · Reviewed by [your name]". No invented authors.

## Logo

The primary logo is flat: an **orange square with a black return arrow (↵)**, then **FOSSNOOBS** in IBM Plex Mono Medium capitals with wide letter-spacing (0.24em). No `$`, no keycap, no lip, no rounded corners. Built by `brand/tools/kit.py` (`mark`, `lockup`, `wordmark`); rerun `python brand/tools/render.py` to regenerate the whole pack.

| Asset | Use |
| --- | --- |
| `fossnoobs-logo-dark.svg` | Default. White name, for the black site and any dark background |
| `fossnoobs-logo-light.svg` | Ink name, for White, white or any light background |
| `fossnoobs-wordmark-ink.svg` / `-white.svg` | Small mark + name at a smaller size: email footers, bylines, watermarks |
| `fossnoobs-icon-enter.svg` | App icon, social avatar, favicon: the orange square with the arrow |
| `fossnoobs-icon-green.svg` | Alternate icon: black "f" on the orange square |
| `fossnoobs-icon-dark.svg` / `-light.svg` | Outlined square on black or white, for places where solid orange is too loud |

**Clear space:** keep empty space equal to half the square's height on every side.

**Minimum size:** the lockup is at least 120px wide (the name gets unreadable below that); below it use the square alone, which works down to 16px.

**Don't:** add a `$` or prompt, round the square, recolour it (always orange `#FF331F` with a black `#0D0106` arrow), add shadows, glows or a 3D lip, change the letter-spacing, or retype the name. The SVGs have the text converted to shapes; always use the files.

## Colour

**Only five colours, everywhere** (site, logos, icons, thumbnails, social, PDFs). No greys, greens or reds; tints are
these five mixed with each other, never a new hue.

| Name | Hex | Role |
| --- | --- | --- |
| Black | `#0D0106` | Dark ground (the default), text on light, text on orange |
| White | `#FBFBFF` | Light ground, text on dark and on blue |
| Orange | `#FF331F` | The brand action colour: the logo mark, primary buttons, "Tested on" badges, new commands, accent text on dark |
| Blue | `#3626A7` | Hairlines and borders on dark, terminal title bars, accent and muted text on light |
| Light blue | `#657ED4` | Muted text on dark, old (struck-through) commands, comments and strings in code, grid lines on light |

- **Proportions:** about 75% black or white ground, 15% text, 10% orange. Orange fills a whole surface only in the app icon.
- **Contrast (WCAG):** white on black 19.9:1 · orange on black 5.6:1 · light blue on black 5.4:1 · blue on white 10.2:1 · white on blue 10.2:1.
  **Never:** orange text on white (3.5:1), white text on orange at small sizes (3.5:1: use black), light blue text on white (3.7:1), blue text on black (2.0:1).
- **Old vs new:** never colour alone. The old command is light blue with a strikethrough; the new one is black on an orange chip.
- **Code blocks:** black background; commands and keywords orange, comments and strings light blue, everything else white (`web/lib/code-theme.json`).

## Type

**IBM Plex Sans** for reading, **IBM Plex Mono** for anything you could type: the logo, commands, file paths, eyebrows, chips. Both are open source (SIL OFL) and self-hosted.

- UI headings (page titles, section titles, the home hero): Plex Mono **Regular**, UPPERCASE, letter-spacing 0.03–0.04em. No bold headlines.
- Article titles and card titles stay sentence case in Plex Sans Medium, because long titles are hard to read in capitals.
- Body: Plex Sans Regular at 17/30.
- Labels (nav, dates, categories, buttons, "By fossnoobs", "Advertisement"): Plex Mono 11–12px, UPPERCASE, letter-spacing 0.16em, `muted` or `accent` (the `.label` class).
- Commands inline in a sentence: Plex Mono on a square tinted chip. Commands as steps: a flat terminal window with a 1px border.

## Shapes and layout (flat, since Nov 2026)

The site and post images are flat. Inspiration: a technical, grid-ruled look.

- **No shadows, no 3D, no rounded corners.** Radius is 0 everywhere (focus rings excepted). No keycap lips, no pressed-key motion, no hover lifts or zooms.
- **Hairlines:** 1px borders in `hairline`. Lists of articles are a grid of cells that share borders (`.grid-cells`); the header nav is a row of bordered cells.
- **Buttons:** `.btn` is an outline (1px, uppercase mono label); `.btn-primary` is a solid orange fill with black text. Hover changes colour only.
- **Corner brackets** (`.corners`, or drawn into images) frame a hero image or panel; post thumbnails carry them built in.
- **Background:** a faint 96px line grid (`.bg-grid`), masked away from text. It replaced the keycap pattern.
- **No** blurred shadows, gradients as decoration, glassmorphism or emoji.

## Imagery

- Real terminal output, captured by running the command. Example IPs use documentation ranges (192.0.2.x) and the hostname user@fossnoobs.
- Diagrams are flat: hairlines, square cells and the palette. No stock photos, no AI-generated people, and no third-party logos unless the post reviews that product.
- Every image has alt text describing what it shows.

## Templates (in the asset pack)

| Template | Size | Layout |
| --- | --- | --- |
| Instagram carousel cover | 2160×2700 (2× of 1080×1350) | Black ground + pattern, eyebrow, huge hook with the old command struck through, a one-line promise, logo bottom-left, "swipe →" |
| Instagram tip slide | 2160×2700 | White, an orange number chip, headline "old is now new", terminal window, one-line tip, logo, "save this" |
| Shorts / Reels cover | 2160×3840 | Black, "30-second linux" eyebrow, question headline, command on an orange chip, logo near the bottom |
| X post image | 3200×1800 | White + grid, headline, struck-through old command → orange new-command chip, logo bottom-right |
| Blog thumbnail (OG) | 2400×1260 | Black, logo, title, "tested on" chip and read time, big Enter key on the right |
| X header | 4500×1500 | Black + grid, centred lockup, tagline with the URL in orange |
| YouTube banner | 3840×2160 | Same, with all content inside the centre safe area (about 2320×640 at this size) |
| LinkedIn banner | 4096×1024 | Same, compact |
| Newsletter header | 2400×800 | White + pattern, light lockup, "fossnoobs weekly · issue #N" |
| Wallpapers | 3840×2160 and 2160×3840 | Grid dark, grid light, Enter, and a desktop command cheat sheet |

## Accessibility

- Contrast as above, checked in both themes. Focus rings are a 2px `accent-text` outline with 2px offset.
- Buttons are real `<button>` or `<a>` elements with visible focus rings.
- Respect reduced motion: no blinking cursors or key-press animations when it's set.

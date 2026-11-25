# fossnoobs

**Linux how-tos, tested for humans.** fossnoobs teaches Linux one tested command at a time. The brand is a keyboard: the name sits on a keycap, and a green Enter key next to it says "run it, it works". Everything else in this system follows from that: keycap shapes, a solid lip instead of shadows, monospace for anything you'd type, and one green that means "go".

![fossnoobs logo](assets/01-logo/fossnoobs-logo-light.svg)

## Positioning and voice

- **Who it's for:** Windows and macOS switchers, CS students, junior developers and homelab tinkerers. They know what a terminal is but not which flags to use.
- **Promise:** every how-to is run on a real system, shows real output, says which version it was tested on ("Tested on Ubuntu 24.04, Nov 2026") and covers what to do when it breaks.
- **Voice:** a patient friend at the next desk. Use "you" and "we" and contractions. Lead with the answer, then explain. One idea per sentence. Explain every flag the first time it appears.
- **Never:** "simply", "just", "obviously", hype words ("ultimate", "insane"), or jokes that punch down at beginners.
- **Name:** always lowercase **fossnoobs**, even at the start of a sentence. The handle is @fossnoobs everywhere; the site is fossnoobs.com.
- **Byline:** "By fossnoobs · Reviewed by [your name]". No invented authors.

## Logo

The primary logo is the **name keycap + Enter key** lockup. There is no `$` and no other symbol in it.

| Asset | Use |
| --- | --- |
| `fossnoobs-logo-light.svg` | Default. On `ground` (Desk Grey), white or any light background |
| `fossnoobs-logo-dark.svg` | On `ground` (Night) or any dark background, photos excluded |
| `fossnoobs-wordmark-ink.svg` / `-white.svg` | Tight spaces where the keys would be too small: email footers, bylines, watermarks |
| `fossnoobs-icon-green.svg` | App icon, social avatar, favicon source: a green key with a white "f" |
| `fossnoobs-icon-enter.svg` | Secondary icon: the Enter key alone. Shorts end cards, "next" buttons, stickers |
| `favicon.svg` | Flat version for 16–48px, no lip (the lip turns to mush at tiny sizes) |

**Clear space:** keep empty space equal to half the key height on every side. At the master size that's 60px, or `space-16` at full size.

**Minimum size:** the lockup is at least 140px wide on screen. Below that, use the wordmark or the green icon. The icon is at least 24px; below 24px use `favicon.svg`.

**Don't:** add a `$` or a prompt, recolour the Enter key (it's always `enter-green`), separate the two keys further apart or stack them, add drop shadows or glows, outline the logo, set it on busy photos, or retype the name in another font. The SVGs have the text converted to shapes; always use the files.

## Colour

Two grounds (Desk Grey for light, Night for dark), one ink, and **one brand green**. Green means "go, this works": the Enter key, primary buttons, prompts and new commands. Red with a strikethrough means "old or wrong". Every other colour is a quiet neutral.

- **Proportions:** about 70% ground and surface, 20% ink and muted text, 10% green. Green never fills a whole page except the app icon and the Enter wallpaper.
- **Text contrast:** `ink`, `muted`, `accent-text`, `old-red`, `warning` and `info` all pass 4.5:1 on `ground` and `surface` in both themes. White text on `enter-green` is 3.3:1, so use it only at 24px+ or bold 19px+ (button labels at 19px bold, icon letters).
- **Green text on Desk Grey** uses `accent-text` (`#166534`, 5.8:1). `#15803D` is 4.1:1 there, so keep it for borders, hovers and text on white.
- **Old vs new:** never rely on red vs green alone. The old command always has a strikethrough, and the new one sits on or next to the green key.

## Type

**IBM Plex Sans** for reading, **IBM Plex Mono** for anything you could type: the logo, commands, file paths, eyebrows, chips. Both are open source (SIL OFL) and self-hosted.

- Headlines: Plex Sans Bold with tight tracking (`display`, `h1`, `h2`).
- Body: Plex Sans Regular at 17/28 (`body`).
- Commands inline in a sentence: Plex Mono on `radius-sm` chips. Commands as steps: a terminal window (`terminal-bg`, `radius-md`, three window dots).
- Eyebrows are lowercase mono, e.g. "linux how-to · 1/6", in `accent-text`.

## Shapes and pattern

- **Keycaps:** a face, a 2px edge and a solid bottom lip (6px at UI size, about 10% of the key height in graphics). Corner radius about 18% of the key's height (`radius-key`).
- **Pressed state:** the lip shrinks to 2px and the key moves down 4px. Use it on buttons for a tactile click.
- **Pattern:** a grid of blank keycaps, very low contrast, fading towards the centre so text stays clear. Use it for wallpapers, headers and slide backgrounds; never behind body text.
- **No** blurred shadows, gradients as decoration, glassmorphism or emoji.

## Imagery

- Real terminal output, captured by running the command. Example IPs use documentation ranges (192.0.2.x) and the hostname user@fossnoobs.
- Diagrams use keycap shapes and the palette. No stock photos, no AI-generated people, and no third-party logos unless the post reviews that product.
- Every image has alt text describing what it shows.

## Templates (in the asset pack)

| Template | Size | Layout |
| --- | --- | --- |
| Instagram carousel cover | 2160×2700 (2× of 1080×1350) | Night ground + pattern, eyebrow, huge hook with the old command struck through, a one-line promise, logo bottom-left, "swipe →" |
| Instagram tip slide | 2160×2700 | Desk Grey, a green number key, headline "old is now new", terminal window, one-line tip, logo, "save this" |
| Shorts / Reels cover | 2160×3840 | Night, "30-second linux" eyebrow, question headline, command on a green chip, logo near the bottom |
| X post image | 3200×1800 | Desk Grey + pattern, headline, old-command chip → green new-command key, logo bottom-right |
| Blog thumbnail (OG) | 2400×1260 | Night, logo, title, "tested on" chip and read time, big Enter key on the right |
| X header | 4500×1500 | Night + pattern, centred lockup, tagline with the URL in green |
| YouTube banner | 3840×2160 | Same, with all content inside the centre safe area (about 2320×640 at this size) |
| LinkedIn banner | 4096×1024 | Same, compact |
| Newsletter header | 2400×800 | Desk Grey + pattern, light lockup, "fossnoobs weekly · issue #N" |
| Wallpapers | 3840×2160 and 2160×3840 | Keycap dark, keycap light, Enter, and a desktop command cheat sheet |

## Accessibility

- Contrast as above, checked in both themes. Focus rings are a 2px `accent-text` outline with 2px offset.
- Keycap buttons are real `<button>` or `<a>` elements; the lip is decoration.
- Respect reduced motion: no blinking cursors or key-press animations when it's set.

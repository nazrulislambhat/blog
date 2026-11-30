"""Renders a tested tip into brand media.

- Instagram carousel: 5-6 slides, 1080x1350 JPEG (rendered at 2x)
- X image: 1600x900 PNG
- YouTube Short: 1080x1920 MP4, ~20 s, typing animation of the real command and output

Everything uses the Keycap brand (brand/tools/kit.py + render.py). Output shown is only what tester.py captured.
"""
import html
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

from PIL import Image
from playwright.sync_api import sync_playwright

from . import config

sys.path.insert(0, str(config.BRAND_TOOLS))
from kit import C, icon_key, lockup  # noqa: E402
from render import page, patt_layer, svg_inline  # noqa: E402

GREEN_L, RED_L, AMBER_L = "#FF331F", "#657ED4", "#FF331F"
CHECK = ('<svg width="44" height="44" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0D0106" '
         'stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')
W, H = 2160, 2700            # carousel at 2x
SW, SH = 2160, 3840          # Short at 2x (rendered at 0.5 device scale -> 1080x1920)


# ------------------------------------------------------------------ text helpers
def md(text: str, mono_color: str | None = None) -> str:
    """Escape, then render `code` spans in the mono font."""
    out = []
    for i, part in enumerate(re.split(r"`([^`]+)`", text)):
        if i % 2:
            style = f"color:{mono_color};" if mono_color else ""
            out.append(f'<span class="mono" style="font-weight:600;white-space:nowrap;{style}">{html.escape(part)}</span>')
        else:
            out.append(html.escape(part))
    return "".join(out)


def headline(text: str) -> str:
    """Escape a headline and keep hyphenated words (SHA-256, Wi-Fi) on one line."""
    return re.sub(r"(\S+-\S+)", r'<span style="white-space:nowrap">\1</span>', html.escape(text))


def fit(n_chars: int, width_px: int, max_px: int, min_px: int = 30) -> int:
    """Font size so a mono line of n_chars fits width_px (Plex Mono advance = 0.6 em)."""
    return int(max(min_px, min(max_px, width_px / max(1, n_chars) / 0.6)))


def hook_size(text: str, base: int) -> int:
    n = len(text)
    return base if n <= 28 else int(base * 0.86) if n <= 40 else int(base * 0.74)


# ------------------------------------------------------------------ terminal block
def terminal(tip, steps, width, max_font, highlight_error=True, visible=None, wrap_cols=58):
    """Terminal window. `visible` = (step_index, chars_typed, show_output) for the Short's typing animation."""
    lines = []
    for i, s in enumerate(steps):
        if visible and i > visible[0]:
            break
        cmd = s["cmd"]
        typed = cmd if not visible or i < visible[0] else cmd[: visible[1]]
        caret = '<span style="background:#FF331F;color:#0D0106">&nbsp;</span>' if visible and i == visible[0] and not visible[2] else ""
        lines.append(f'<span style="color:{GREEN_L}">$</span> <span style="color:#FBFBFF">{html.escape(typed)}</span>{caret}')
        if visible and i == visible[0] and not visible[2]:
            break
        for ln in (s.get("output") or "").splitlines():
            color = RED_L if highlight_error and tip.get("error") and tip["error"] in ln else "#FBFBFF"
            lines.append(f'<span style="color:{color}">{html.escape(ln) or "&nbsp;"}</span>')
        if i < len(steps) - 1:
            lines.append("&nbsp;")
    longest = max([len(s["cmd"]) + 2 for s in steps] + [len(l) for s in steps for l in (s.get("output") or "").splitlines()] + [10])
    size = fit(min(longest, wrap_cols), width - 140, max_font)   # past wrap_cols lines wrap instead of shrinking
    title = f'fossnoobs@{tip["image"].replace(":", "-")}'
    dots = "".join('<span style="width:24px;height:24px;background:#3626A7;display:block"></span>' for _ in range(3))
    return (f'<div style="width:{width}px;border:6px solid #3626A7;background:#0D0106;overflow:hidden">'
            f'<div style="display:flex;align-items:center;gap:30px;background:#3626A7;padding:30px 44px">'
            f'<div style="display:flex;gap:16px">{dots}</div>'
            f'<div class="mono" style="font-size:38px;color:#657ED4;font-weight:500">{html.escape(title)}</div></div>'
            f'<div class="mono" style="padding:52px 64px 60px;font-size:{size}px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere">{"<br>".join(lines)}</div></div>')


# ------------------------------------------------------------------ shared slide chrome
def chrome(n, total, theme):
    logo = svg_inline(lockup, "dark" if theme == "dark" else "light", 1.5)
    color = "#FBFBFF" if theme == "dark" else C["ink"]
    return (f'<div class="abs" style="left:150px;right:150px;bottom:140px;display:flex;justify-content:space-between;align-items:center">'
            f'{logo}<div class="mono" style="font-size:52px;font-weight:600;color:{color}">{n}/{total}</div></div>')


def label(tip, color):
    fmt = config.FORMAT_LABEL[tip["format"]]
    cat = config.CATEGORY_LABEL.get(tip["category"], tip["category"].replace("-", " "))
    text = fmt if cat == fmt or cat in fmt else f"{fmt} · {cat}"
    return f'<div class="mono" style="font-size:60px;font-weight:600;color:{color};letter-spacing:1px">{html.escape(text)}</div>'


def content(inner, top=0, bottom=380):
    return (f'<div class="abs" style="left:150px;right:150px;top:{top}px;bottom:{bottom}px;display:flex;flex-direction:column;justify-content:center">'
            f'{inner}</div>')


def old_new_chips(old, new, size=110):
    old_chip = (f'<span class="mono" style="font-size:{size}px;font-weight:700;color:#657ED4;background:#0D0106;border:5px solid #3626A7;'
                f'padding:26px 54px;text-decoration:line-through;text-decoration-thickness:8px;display:inline-block">{html.escape(old)}</span>')
    new_chip = (f'<span class="mono" style="font-size:{size}px;font-weight:700;color:#0D0106;background:{C["green"]};border:5px solid {C["green_d"]};'
                f'"green_s"]};padding:26px 54px;display:inline-block">{html.escape(new)}</span>')
    return (f'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:50px;margin-top:110px">{old_chip}'
            f'<span class="mono" style="font-size:{size}px;color:#657ED4">&#8594;</span>{new_chip}</div>')


# ------------------------------------------------------------------ carousel slides
def slide_cover(tip, n, total):
    if tip["format"] == "quiz":
        title = md(tip["quiz"]["question"], GREEN_L)
    else:
        title = headline(tip["hook"])
    extra = old_new_chips(tip["old"]["cmd"], tip["steps"][0]["cmd"].split(" |")[0][:22], 96) if tip["format"] == "old-vs-new" else ""
    body = (patt_layer("dark", 120, 94)
            + '<div class="abs" style="inset:0;background:linear-gradient(180deg, rgba(13,1,6,.72), rgba(13,1,6,.97) 55%)"></div>'
            + content(f'{label(tip, GREEN_L)}<div style="font-size:{hook_size(tip["hook"], 250)}px;font-weight:700;line-height:1.02;'
                      f'letter-spacing:-5px;color:#FBFBFF;margin-top:80px">{title}</div>{extra}'
                      f'<div class="mono" style="font-size:56px;font-weight:600;color:#657ED4;margin-top:110px">swipe &#8594;</div>')
            + chrome(n, total, "dark"))
    return page(W, H, body, C["night"])


def slide_terminal(tip, steps, heading, n, total, note=None):
    note_html = f'<div style="font-size:72px;line-height:1.4;color:{C["slate"]};margin-top:80px">{md(note, C["ink"])}</div>' if note else ""
    body = content(f'{label(tip, C["green_s"])}'
                   f'<div style="font-family:'Plex Mono',monospace;font-size:120px;font-weight:400;line-height:1.08;letter-spacing:0.03em;text-transform:uppercase;color:{C["ink"]};margin:60px 0 80px">{md(heading, C["green_s"])}</div>'
                   f'{terminal(tip, steps, W - 300, 70)}{note_html}') + chrome(n, total, "light")
    return page(W, H, body, C["desk"])


def slide_quiz_options(tip, n, total):
    opts = "".join(
        f'<div style="display:flex;align-items:center;gap:50px;background:#FBFBFF;border:5px solid #657ED4;'
        f'padding:44px 56px;margin-top:44px"><span class="mono" style="font-size:80px;font-weight:700;color:{C["ink"]};'
        f'background:#FBFBFF;padding:6px 34px">{"ABC"[i]}</span>'
        f'<span style="font-size:72px;line-height:1.25;color:{C["ink"]}">{md(o, C["green_s"])}</span></div>'
        for i, o in enumerate(tip["quiz"]["options"]))
    body = content(f'{label(tip, C["green_s"])}<div style="font-family:'Plex Mono',monospace;font-size:120px;font-weight:400;line-height:1.08;letter-spacing:0.03em;text-transform:uppercase;color:{C["ink"]};margin:60px 0 40px">'
                   f'{md(tip["quiz"]["question"], C["green_s"])}</div>{opts}'
                   f'<div class="mono" style="font-size:56px;font-weight:600;color:{C["slate"]};margin-top:80px">pick one, then swipe &#8594;</div>') + chrome(n, total, "light")
    return page(W, H, body, C["desk"])


def slide_explain(tip, n, total, heading="What's going on"):
    items = list(tip["explain"])
    if tip["format"] == "old-vs-new" and tip.get("old", {}).get("why"):
        items = [f'`{tip["old"]["cmd"]}`: {tip["old"]["why"]}'] + items
    bullets = "".join(
        f'<div style="display:flex;gap:44px;align-items:flex-start;margin-top:64px">'
        f'<div style="flex:none;margin-top:12px">{svg_inline(icon_key, str(i + 1), 0.9, "green")}</div>'
        f'<div style="font-size:76px;line-height:1.38;color:{C["ink"]}">{md(e, C["green_s"])}</div></div>'
        for i, e in enumerate(items[:4]))
    body = content(f'{label(tip, C["green_s"])}<div style="font-family:'Plex Mono',monospace;font-size:130px;font-weight:400;letter-spacing:0.03em;text-transform:uppercase;color:{C["ink"]};margin-top:60px">{heading}</div>{bullets}') + chrome(n, total, "light")
    return page(W, H, body, C["desk"])


def slide_bonus(tip, n, total, date_str):
    tested = (f'<div class="mono" style="display:inline-flex;align-items:center;gap:22px;font-size:54px;font-weight:600;color:#0D0106;background:{GREEN_L};'
              f'padding:22px 40px;margin-top:110px">{CHECK}tested on {html.escape(tip["image"].replace(":", " "))} · {date_str}</div>')
    body = content(f'{label(tip, C["green_s"])}<div style="display:flex;align-items:center;gap:44px;margin-top:60px">{svg_inline(icon_key, "+", 1.6, "enter")}'
                   f'<div style="font-family:'Plex Mono',monospace;font-size:130px;font-weight:400;letter-spacing:0.03em;text-transform:uppercase;color:{C["ink"]}">Bonus</div></div>'
                   f'<div style="font-size:96px;line-height:1.32;color:{C["ink"]};margin-top:80px">{md(tip["bonus"], C["green_s"])}</div><div>{tested}</div>') + chrome(n, total, "light")
    return page(W, H, body, C["desk"])


def slide_cta(tip, n, total):
    body = (patt_layer("dark", 120, 94)
            + '<div class="abs" style="inset:0;background:rgba(13,1,6,.9)"></div>'
            + f'<div class="abs center" style="inset:0;bottom:380px;flex-direction:column;text-align:center;padding:0 160px">'
              f'{svg_inline(icon_key, "f", 3.4, "enter")}'
              f'<div style="font-family:'Plex Mono',monospace;font-size:150px;font-weight:400;line-height:1.05;letter-spacing:0.03em;text-transform:uppercase;color:#FBFBFF;margin-top:120px">Save this for later.</div>'
              f'<div style="font-size:80px;line-height:1.35;color:#FBFBFF;margin-top:70px">A tested Linux tip every day.<br>Follow <span class="mono" style="color:{GREEN_L};font-weight:600">@fossnoobs</span></div>'
              f'<div class="mono" style="font-size:56px;color:#657ED4;margin-top:90px">more: {html.escape(more_path(tip))}</div></div>'
            + chrome(n, total, "dark"))
    return page(W, H, body, C["night"])


def more_path(tip):
    """Same rule as the post links: the category page once it has posts, otherwise the blog."""
    cat = tip["category"]
    return f"fossnoobs.com/category/{cat}" if cat in config.published_categories() else "fossnoobs.com/blog"


def carousel_pages(tip, date_str):
    steps = tip["steps"]
    if tip["format"] == "fix-it":
        builders = [
            lambda n, t: slide_cover(tip, n, t),
            lambda n, t: slide_terminal(tip, steps[:1], "You run this and see:", n, t),
            lambda n, t: slide_terminal(tip, steps[1:], "The fix:", n, t, steps[1].get("say")),
            lambda n, t: slide_explain(tip, n, t, "Why it happens"),
            lambda n, t: slide_bonus(tip, n, t, date_str),
            lambda n, t: slide_cta(tip, n, t),
        ]
    elif tip["format"] == "quiz":
        right = tip["quiz"]["options"][tip["quiz"]["answer"]]
        builders = [
            lambda n, t: slide_cover(tip, n, t),
            lambda n, t: slide_quiz_options(tip, n, t),
            lambda n, t: slide_terminal(tip, steps, f'Answer {"ABC"[tip["quiz"]["answer"]]}: {right}', n, t),
            lambda n, t: slide_explain(tip, n, t),
            lambda n, t: slide_cta(tip, n, t),
        ]
    else:
        heading = steps[0].get("say") or "Type this:"
        builders = [
            lambda n, t: slide_cover(tip, n, t),
            lambda n, t: slide_terminal(tip, steps, heading, n, t),
            lambda n, t: slide_explain(tip, n, t),
            lambda n, t: slide_bonus(tip, n, t, date_str),
            lambda n, t: slide_cta(tip, n, t),
        ]
    return [b(i + 1, len(builders)) for i, b in enumerate(builders)]


# ------------------------------------------------------------------ X image
def x_image(tip):
    steps = tip["steps"][-2:] if tip["format"] == "fix-it" else tip["steps"]
    trimmed = [{**s, "output": "\n".join((s.get("output") or "").splitlines()[:7])} for s in steps]
    head = (old_new_chips(tip["old"]["cmd"], tip["steps"][0]["cmd"].split(" |")[0][:22], 56) if tip["format"] == "old-vs-new" else "")
    body = (f'<div class="abs" style="left:140px;top:120px;right:140px;bottom:120px;display:flex;gap:110px;align-items:center">'
            f'<div style="flex:1 1 0">{label(tip, C["green_s"])}'
            f'<div style="font-family:'Plex Mono',monospace;font-size:{hook_size(tip["hook"], 150)}px;font-weight:400;line-height:1.04;letter-spacing:0.03em;text-transform:uppercase;color:{C["ink"]};margin-top:60px">{headline(tip["hook"])}</div>'
            f'{head}<div style="margin-top:110px">{svg_inline(lockup, "light", 1.5)}</div></div>'
            f'<div style="flex:none">{terminal(tip, trimmed, 1560, 60)}</div></div>')
    return page(3200, 1800, body, C["desk"])


# ------------------------------------------------------------------ Short frames
def short_frame(tip, kind, visible=None):
    if kind == "title":
        inner = (f'<div class="mono" style="font-size:78px;font-weight:600;color:{GREEN_L};margin-bottom:100px">{html.escape(config.FORMAT_LABEL[tip["format"]])}</div>'
                 f'<div style="font-family:'Plex Mono',monospace;font-size:{hook_size(tip["hook"], 210)}px;font-weight:400;line-height:1.02;letter-spacing:0.03em;text-transform:uppercase;color:#FBFBFF">{headline(tip["hook"])}</div>')
        if tip["format"] == "old-vs-new":
            inner += f'<div style="display:flex;justify-content:center">{old_new_chips(tip["old"]["cmd"], tip["steps"][0]["cmd"].split(" |")[0][:18], 96)}</div>'
        body = (patt_layer("dark", 120, 94) + '<div class="abs" style="inset:0;background:rgba(13,1,6,.88)"></div>'
                + f'<div class="abs center" style="inset:0;bottom:500px;flex-direction:column;padding:0 170px;text-align:center">{inner}</div>')
    elif kind == "term":
        steps = tip["steps"]
        say = steps[visible[0]].get("say") or ""
        body = (f'<div class="abs" style="left:90px;right:90px;top:180px;bottom:620px;display:flex;flex-direction:column;justify-content:center">{label(tip, GREEN_L)}'
                f'<div style="font-family:'Plex Mono',monospace;font-size:130px;font-weight:400;line-height:1.08;letter-spacing:0.03em;text-transform:uppercase;color:#FBFBFF;margin:60px 0 90px">{md(say, GREEN_L)}</div>'
                f'{terminal(tip, steps, SW - 180, 100, visible=visible, wrap_cols=34)}</div>')
    elif kind == "explain":
        bullets = "".join(f'<div style="font-size:92px;line-height:1.35;color:#FBFBFF;margin-top:80px">{md(e, GREEN_L)}</div>' for e in tip["explain"][:3])
        body = (f'<div class="abs" style="left:150px;right:150px;top:0;bottom:500px;display:flex;flex-direction:column;justify-content:center">'
                f'<div style="font-size:140px;font-weight:700;color:#FBFBFF;letter-spacing:-4px">What&#39;s going on</div>{bullets}</div>')
    else:  # cta
        body = (patt_layer("dark", 120, 94) + '<div class="abs" style="inset:0;background:rgba(13,1,6,.9)"></div>'
                + f'<div class="abs center" style="inset:0;flex-direction:column;text-align:center;padding:0 160px">{svg_inline(icon_key, "f", 4, "enter")}'
                  f'<div style="font-family:'Plex Mono',monospace;font-size:170px;font-weight:400;line-height:1.05;letter-spacing:0.03em;text-transform:uppercase;color:#FBFBFF;margin-top:140px">Follow for a tested tip every day.</div>'
                  f'<div class="mono" style="font-size:80px;color:{GREEN_L};margin-top:90px;font-weight:600">@fossnoobs</div></div>')
    body += f'<div class="abs center" style="left:0;right:0;bottom:300px">{svg_inline(lockup, "dark", 2.0)}</div>'
    return page(SW, SH, body, C["night"])


def short_timeline(tip):
    """List of (html, seconds). Typing at ~2 chars per frame, 0.05 s each."""
    frames = [(short_frame(tip, "title"), 2.6)]
    for i, s in enumerate(tip["steps"]):
        cmd = s["cmd"]
        for k in range(0, len(cmd) + 1, 2):
            frames.append((short_frame(tip, "term", (i, k, False)), 0.05))
        frames.append((short_frame(tip, "term", (i, len(cmd), False)), 0.5))
        frames.append((short_frame(tip, "term", (i, len(cmd), True)), 3.4))
    frames.append((short_frame(tip, "explain"), 5.0))
    frames.append((short_frame(tip, "cta"), 3.0))
    return frames


# ------------------------------------------------------------------ driver
def _shoot(pg, doc, path, w, h):
    tmp = pathlib.Path(tempfile.gettempdir()) / "fn-frame.html"
    tmp.write_text(doc)
    pg.goto(tmp.as_uri())
    pg.evaluate("document.fonts.ready")
    pg.screenshot(path=str(path), clip={"x": 0, "y": 0, "width": w, "height": h})


def render_tip(tip, outdir: pathlib.Path, date_str: str, with_short=True):
    """Writes ig-1.jpg.., x.png, short.mp4 into outdir. Returns dict of relative file names."""
    outdir.mkdir(parents=True, exist_ok=True)
    files = {"instagram": [], "x": "x.png", "short": None}
    import os
    exe = os.environ.get("CHROME_PATH") or (shutil.which("google-chrome") or None)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe)
        pg = b.new_page(viewport={"width": W, "height": H})
        for i, doc in enumerate(carousel_pages(tip, date_str), 1):
            raw = outdir / f".ig-{i}.png"
            _shoot(pg, doc, raw, W, H)
            Image.open(raw).convert("RGB").resize((1080, 1350), Image.LANCZOS).save(outdir / f"ig-{i}.jpg", quality=90, optimize=True)
            raw.unlink()
            files["instagram"].append(f"ig-{i}.jpg")
        pg.set_viewport_size({"width": 3200, "height": 1800})
        raw = outdir / ".x.png"
        _shoot(pg, x_image(tip), raw, 3200, 1800)
        Image.open(raw).convert("RGB").resize((1600, 900), Image.LANCZOS).save(outdir / "x.png", optimize=True)
        raw.unlink()
        pg.close()
        if with_short:
            files["short"] = _render_short(b, tip, outdir)
        b.close()
    (outdir / "files.json").write_text(json.dumps(files, indent=2))
    return files


def _render_short(browser, tip, outdir):
    ctx = browser.new_context(viewport={"width": SW, "height": SH}, device_scale_factor=0.5)
    pg = ctx.new_page()
    with tempfile.TemporaryDirectory(prefix="fn-short-") as tmp:
        tmp = pathlib.Path(tmp)
        lines, last = [], None
        for i, (doc, secs) in enumerate(short_timeline(tip)):
            f = tmp / f"{i:04d}.png"
            _shoot(pg, doc, f, SW, SH)
            lines += [f"file '{f}'", f"duration {secs}"]
            last = f
        lines.append(f"file '{last}'")                       # concat demuxer needs the last frame twice
        (tmp / "list.txt").write_text("\n".join(lines) + "\n")
        out = outdir / "short.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(tmp / "list.txt"),
                        "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                        "-vf", "scale=1080:1920:flags=lanczos,fps=30,format=yuv420p",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "64k",
                        "-shortest", "-movflags", "+faststart", str(out)], check=True)
    ctx.close()
    return "short.mp4"

"""Brand-styled images for blog posts: OG thumbnail, terminal shots and old->new cheat sheets.

Used by the content pipeline (M2/M7) and by hand:

    python brand/tools/post_assets.py og --title "How to ..." --meta "tested on Ubuntu 24.04" --meta "9 min read" --out thumb.webp
    python brand/tools/post_assets.py spec post-images.json      # renders every image listed in a JSON spec

Spec format: {"outdir": "...", "images": [{"kind": "og"|"terminal"|"cheatsheet", "file": "name.webp", ...}]}
Everything renders at 2x and is saved as WebP at the final size.
"""
import argparse, html, json, os, pathlib, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import C, lockup, icon_key  # noqa: E402
from render import page, patt_layer, svg_inline  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image  # noqa: E402

TERM_BG, TERM_BAR, TERM_TEXT = "#0B1220", "#1E293B", "#E2E8F0"
CHECK = ('<svg width="36" height="36" viewBox="0 0 24 24" style="vertical-align:-5px;margin-right:12px">'
         '<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')
e = html.escape


# ---------------------------------------------------------------- OG thumbnail (1200x630)
def og_html(title, meta):
    size = 140 if len(title) <= 48 else 118 if len(title) <= 70 else 100
    chips = ""
    for i, m in enumerate(meta or []):
        if i == 0:
            chips += f'<div class="mono" style="font-size:44px;font-weight:600;color:#0F172A;background:#4ADE80;border-radius:18px;padding:16px 30px">{CHECK}{e(m)}</div>'
        else:
            chips += f'<div class="mono" style="font-size:44px;font-weight:500;color:#CBD5E1;border:3px solid #334155;border-radius:18px;padding:13px 30px">{e(m)}</div>'
    body = (patt_layer("dark", 120, 94)
            + '<div class="abs" style="inset:0;background:linear-gradient(90deg, rgba(15,23,42,.98) 0%, rgba(15,23,42,.93) 60%, rgba(15,23,42,.6) 100%)"></div>'
            + f'<div class="abs" style="left:150px;top:0;bottom:0;width:1650px;display:flex;flex-direction:column;justify-content:center"><div>{svg_inline(lockup, "dark", 1.6)}</div>'
            + f'<div style="font-size:{size}px;font-weight:700;line-height:1.05;letter-spacing:-3px;color:#F8FAFC;margin-top:100px;max-width:1380px">{e(title)}</div>'
            + f'<div style="display:flex;gap:30px;margin-top:80px">{chips}</div></div>'
            + f'<div class="abs" style="right:150px;top:50%;transform:translateY(-50%)">{svg_inline(icon_key, "f", 4.2, "enter")}</div>')
    return 2400, 1260, page(2400, 1260, body, C["night"]), (1200, 630)


# ---------------------------------------------------------------- terminal window (width 1600 -> 800 css)
def _term_line(line):
    """'$ cmd' = prompt, '# ...' = comment, '! ...' = warning, '+ ...' = success, '~ ...' = path, else output."""
    if line.startswith("$ "):
        return f'<span style="color:#4ADE80">$</span> <span style="color:#F8FAFC">{e(line[2:])}</span>'
    if line.startswith("# "):
        return f'<span style="color:#64748B">{e(line)}</span>'
    if line.startswith("! "):
        return f'<span style="color:#FBBF24">{e(line[2:])}</span>'
    if line.startswith("+ "):
        return f'<span style="color:#4ADE80">{e(line[2:])}</span>'
    if line.startswith("~ "):
        m = re.match(r"(\S+)(.*)", line[2:])
        return f'<span style="color:#60A5FA">{e(m.group(1))}</span><span style="color:#CBD5E1">{e(m.group(2))}</span>'
    return f'<span style="color:#CBD5E1">{e(line)}</span>'


def terminal_html(title, lines, width=1600):
    rows = "\n".join(_term_line(l) for l in lines)
    body = (f'<div style="display:inline-block;min-width:{width}px;padding:48px;background:{C["night"]}">'
            f'<div id="win" style="border-radius:24px;border:4px solid #334155;border-bottom:16px solid #334155;background:{TERM_BG};overflow:hidden">'
            f'<div style="display:flex;align-items:center;gap:20px;background:{TERM_BAR};padding:22px 32px">'
            f'<div style="display:flex;gap:12px">' + "".join(f'<span style="width:22px;height:22px;border-radius:50%;background:{c};display:block"></span>' for c in ("#334155",) * 3)
            + f'</div><div class="mono" style="font-size:26px;color:#94A3B8;font-weight:500">{e(title)}</div>'
            f'<div style="margin-left:auto">{svg_inline(icon_key, "f", 0.42, "enter")}</div></div>'
            f'<pre class="mono" style="margin:0;padding:40px 44px 48px;font-size:30px;line-height:1.6;white-space:pre;color:{TERM_TEXT}">{rows}</pre></div></div>')
    return 2800, None, page(2800, 4000, body, C["night"]), None  # wide viewport; crop fits the window


# ---------------------------------------------------------------- old -> new cheat sheet
def cheatsheet_html(title, subtitle, groups, width=2000, labels=("OLD", "USE INSTEAD", "WHAT IT DOES")):
    head = (f'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:40px">'
            f'<div><div class="mono" style="font-size:72px;font-weight:700;letter-spacing:-1px;color:#F8FAFC">{e(title)}</div>'
            f'<div style="font-size:32px;color:#94A3B8;margin-top:14px">{e(subtitle)}</div></div>'
            f'{svg_inline(lockup, "dark", 0.9)}</div>')
    cols = ('<div class="mono" style="display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:24px;font-size:24px;font-weight:600;'
            'letter-spacing:2px;color:#94A3B8;margin:60px 0 10px;padding:0 28px">'
            + "".join(f'<div>{e(l)}</div>' for l in labels) + '</div>')
    rows = ""
    for g in groups:
        rows += f'<div class="mono" style="font-size:26px;font-weight:600;letter-spacing:2px;color:#4ADE80;margin:44px 0 16px">{e(g["name"].upper())}</div>'
        for old, new, what in g["rows"]:
            rows += ('<div style="display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:24px;align-items:center;'
                     'background:#1E293B;border:3px solid #334155;border-bottom-width:9px;border-radius:18px;padding:18px 28px;margin-bottom:14px">'
                     f'<div class="mono" style="font-size:30px;color:#F87171;text-decoration:line-through;text-decoration-thickness:3px">{e(old)}</div>'
                     f'<div><span class="mono" style="font-size:30px;font-weight:700;color:#FFFFFF;background:#16A34A;border:3px solid #15803D;border-bottom-width:8px;border-radius:12px;padding:4px 16px;display:inline-block">{e(new)}</span></div>'
                     f'<div style="font-size:30px;color:#E2E8F0">{e(what)}</div></div>')
    body = f'<div id="win" style="padding:90px 100px 100px;background:{C["night"]}">{head}{cols}{rows}</div>'
    return width, None, page(width, 6000, body, C["night"]), None


# ---------------------------------------------------------------- rendering
def render(jobs):
    """jobs: list of (out_path, (w, h|None, html, final_size|None))."""
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None)
        for out, (w, h, doc, final) in jobs:
            out = pathlib.Path(out)
            out.parent.mkdir(parents=True, exist_ok=True)
            tmp = pathlib.Path("/tmp/post_asset.html")
            tmp.write_text(doc)
            pg = b.new_page(viewport={"width": w, "height": h or 1000})
            pg.goto(tmp.as_uri())
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(150)
            raw = pathlib.Path("/tmp/post_asset.png")
            if h:
                pg.screenshot(path=str(raw))
            else:  # auto height: crop to the content block
                pg.evaluate("document.documentElement.style.height='auto';document.body.style.height='auto'")
                el = pg.locator("body > div").first
                el.screenshot(path=str(raw))
            pg.close()
            im = Image.open(raw).convert("RGB")
            im = im.resize(final or (im.width // 2, im.height // 2), Image.LANCZOS)
            if out.suffix == ".webp":
                im.save(out, "WEBP", quality=88, method=6)
            else:
                im.save(out, optimize=True)
            print(f"{out}  {im.width}x{im.height}")
        b.close()


def from_spec(spec_path):
    spec = json.loads(pathlib.Path(spec_path).read_text())
    outdir = pathlib.Path(spec.get("outdir", "."))
    jobs = []
    for it in spec["images"]:
        k = it["kind"]
        if k == "og":
            j = og_html(it["title"], it.get("meta", []))
        elif k == "terminal":
            j = terminal_html(it["title"], it["lines"])
        elif k == "cheatsheet":
            j = cheatsheet_html(it["title"], it.get("subtitle", ""), it["groups"], labels=tuple(it.get("labels", ("OLD", "USE INSTEAD", "WHAT IT DOES"))))
        else:
            raise SystemExit(f"unknown kind {k}")
        jobs.append((outdir / it["file"], j))
    render(jobs)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    o = sub.add_parser("og"); o.add_argument("--title", required=True); o.add_argument("--meta", action="append"); o.add_argument("--out", required=True)
    s = sub.add_parser("spec"); s.add_argument("path")
    a = ap.parse_args()
    if a.cmd == "og":
        render([(a.out, og_html(a.title, a.meta))])
    else:
        from_spec(a.path)

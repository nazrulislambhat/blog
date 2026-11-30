import sys, os, base64, pathlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import C, lockup, icon_key, wordmark, svg_doc, mark
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / "assets"
F = (HERE.parent / "fonts").as_uri() + "/"
FONTS = f"""
@font-face{{font-family:'Plex Mono';src:url('{F}IBMPlexMono-Bold.woff2');font-weight:700}}
@font-face{{font-family:'Plex Mono';src:url('{F}IBMPlexMono-SemiBold.woff2');font-weight:600}}
@font-face{{font-family:'Plex Mono';src:url('{F}IBMPlexMono-Medium.woff2');font-weight:500}}
@font-face{{font-family:'Plex Mono';src:url('{F}IBMPlexMono-Regular.woff2');font-weight:400}}
@font-face{{font-family:'Plex Sans';src:url('{F}IBMPlexSans-Bold.woff2');font-weight:700}}
@font-face{{font-family:'Plex Sans';src:url('{F}IBMPlexSans-SemiBold.woff2');font-weight:600}}
@font-face{{font-family:'Plex Sans';src:url('{F}IBMPlexSans-Medium.woff2');font-weight:500}}
@font-face{{font-family:'Plex Sans';src:url('{F}IBMPlexSans-Regular.woff2');font-weight:400}}
"""


def svg_inline(fn, *a, **k):
    inner, w, h = fn(*a, **k)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}" style="display:block;overflow:visible">{inner}</svg>'


def pattern(theme, cell=180, key=140, opacity=1.0):
    """Flat hairline grid (replaced the keycap pattern). `key` is ignored, kept for old callers."""
    col = C["line"] if theme == "dark" else C["lblue"]
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{cell}" height="{cell}"><g opacity="{opacity}">'
           f'<path d="M0 0.5H{cell}M0.5 0V{cell}" stroke="{col}" stroke-width="{max(1, cell // 90)}"/></g></svg>')
    return "url('data:image/svg+xml;base64," + base64.b64encode(svg.encode()).decode() + "')"


def page(w, h, body, bg):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:{w}px;height:{h}px;overflow:hidden}}
body{{background:{bg};font-family:'Plex Sans',sans-serif;-webkit-font-smoothing:antialiased;position:relative}}
.mono{{font-family:'Plex Mono',monospace}}
.abs{{position:absolute}}
.center{{display:flex;align-items:center;justify-content:center}}
</style></head><body>{body}</body></html>"""


JOBS = []


def job(path, w, h, body, bg):
    JOBS.append((path, w, h, page(w, h, body, bg)))


def fade(theme):
    c = "13,1,6" if theme == "dark" else "251,251,255"
    return f'<div class="abs" style="inset:0;background:radial-gradient(ellipse at center, rgba({c},0.97) 0%, rgba({c},0.9) 38%, rgba({c},0.55) 70%, rgba({c},0.25) 100%)"></div>'


def patt_layer(theme, cell=180, key=140):
    return f'<div class="abs" style="inset:0;background-image:{pattern(theme, cell, key)};background-position:center"></div>'


# ---------- wallpapers ----------
def wallpaper(path, w, h, theme, unit, tag_size):
    bg = C["night"] if theme == "dark" else C["desk"]
    tag_col = "#657ED4" if theme == "dark" else C["slate"]
    logo = svg_inline(lockup, theme, unit)
    body = (patt_layer(theme, int(180 * unit / 4), int(140 * unit / 4)) + fade(theme) +
            f'<div class="abs center" style="inset:0;flex-direction:column;gap:{int(70*unit/4)}px">{logo}'
            f'<div class="mono" style="font-size:{tag_size}px;font-weight:500;color:{tag_col};letter-spacing:0.02em">Linux how-tos, tested.</div></div>')
    job(path, w, h, body, bg)


wallpaper("04-wallpapers/desktop-4k-grid-dark.png", 3840, 2160, "dark", 4, 64)
wallpaper("04-wallpapers/desktop-4k-grid-light.png", 3840, 2160, "light", 4, 64)
wallpaper("04-wallpapers/mobile-4k-grid-dark.png", 2160, 3840, "dark", 2.6, 52)
wallpaper("04-wallpapers/mobile-4k-grid-light.png", 2160, 3840, "light", 2.6, 52)


def enter_wall(path, w, h, unit, wm_unit, pos):
    key = svg_inline(icon_key, "f", unit, "enter")
    wm = svg_inline(wordmark, "#FBFBFF", wm_unit, False)
    body = (f'<div class="abs" style="{pos}">{key}</div>'
            f'<div class="abs" style="left:{int(w*0.06)}px;bottom:{int(h*0.07)}px;display:flex;flex-direction:column;gap:{int(24*wm_unit)}px">{wm}'
            f'<div class="mono" style="font-size:{int(26*wm_unit)}px;font-weight:500;color:#657ED4">press enter to learn linux</div></div>')
    job(path, w, h, body, C["night"])


enter_wall("04-wallpapers/desktop-4k-enter.png", 3840, 2160, 9, 1.6, "right:14%;top:50%;transform:translateY(-55%)")
enter_wall("04-wallpapers/mobile-4k-enter.png", 2160, 3840, 9, 1.4, "left:50%;top:36%;transform:translate(-50%,-50%)")

rows = [("ifconfig", "ip addr"), ("ifconfig eth0 up", "ip link set eth0 up"), ("netstat -tulpn", "ss -tulpn"), ("route -n", "ip route"),
        ("arp -a", "ip neigh"), ("iwconfig", "iw dev"), ("egrep 'a|b'", "grep -E 'a|b'"), ("fgrep 'a.b'", "grep -F 'a.b'"),
        ("scp -r dir host:", "rsync -avP dir host:"), ("iptables -L", "nft list ruleset")]
cells = "".join(
    f'<div class="mono" style="font-size:66px;color:#657ED4;text-decoration:line-through;text-decoration-thickness:4px;opacity:.85">{a}</div>'
    f'<div class="mono" style="font-size:66px;color:#657ED4">&#8594;</div>'
    f'<div class="mono" style="font-size:66px;font-weight:600;color:#FF331F">{b}</div>' for a, b in rows)
logo_s = svg_inline(lockup, "dark", 1.6)
job("04-wallpapers/desktop-4k-cheatsheet.png", 3840, 2160,
    patt_layer("dark") + f'<div class="abs" style="inset:0;background:rgba(13,1,6,.9)"></div>'
    f'<div class="abs" style="left:300px;top:230px;right:300px">'
    f'<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:110px">'
    f'<div><div class="mono" style="font-size:44px;font-weight:500;color:#FF331F;margin-bottom:22px">~ old command &#8594; modern replacement</div>'
    f'<div class="mono" style="font-size:110px;font-weight:400;color:#FBFBFF;letter-spacing:0.04em;text-transform:uppercase;line-height:1">Linux cheat sheet</div></div>{logo_s}</div>'
    f'<div style="display:grid;grid-template-columns:auto auto 1fr;column-gap:90px;row-gap:58px;align-items:center">{cells}</div></div>',
    C["night"])

# ---------- avatars & favicons masters ----------
for name, bg, v in (("avatar-green-on-grey", C["desk"], "green"), ("avatar-green-on-night", C["night"], "green"), ("avatar-enter-on-night", C["night"], "enter")):
    key = svg_inline(icon_key, "f", 20, v)
    job(f"05-social-profile/{name}-4096.png", 4096, 4096, f'<div class="abs center" style="inset:0">{key}</div>', bg)

# ---------- headers ----------
def header(path, w, h, unit, tag, safe=None):
    logo = svg_inline(lockup, "dark", unit)
    body = patt_layer("dark", int(180 * unit / 4), int(140 * unit / 4)) + fade("dark")
    body += (f'<div class="abs center" style="inset:0;flex-direction:column;gap:{int(60*unit/4)}px">{logo}'
             f'<div class="mono" style="font-size:{int(tag)}px;font-weight:500;color:#657ED4">Linux how-tos, tested. <span style="color:#FF331F">fossnoobs.com</span></div></div>')
    job(path, w, h, body, C["night"])


header("06-headers/x-header-4500x1500.png", 4500, 1500, 3.4, 62)
header("06-headers/youtube-banner-3840x2160.png", 3840, 2160, 2.9, 54)  # content sits inside the 2324x640 centre safe area
header("06-headers/linkedin-banner-4096x1024.png", 4096, 1024, 2.4, 46)

nl_logo = svg_inline(lockup, "light", 2)
job("06-headers/newsletter-header-2400x800.png", 2400, 800,
    patt_layer("light", 90, 70) + fade("light") +
    f'<div class="abs center" style="inset:0;flex-direction:column;gap:34px">{nl_logo}'
    f'<div class="mono" style="font-size:44px;font-weight:600;color:{C["green_d"]}">fossnoobs weekly · issue #1</div></div>', C["desk"])

# ---------- social templates ----------
small_dark = svg_inline(lockup, "dark", 1.5)
small_light = svg_inline(lockup, "light", 1.5)
job("07-social-templates/instagram-carousel-cover-2160x2700.png", 2160, 2700,
    patt_layer("dark", 120, 94) + f'<div class="abs" style="inset:0;background:linear-gradient(180deg, rgba(13,1,6,.75), rgba(13,1,6,.97) 55%)"></div>'
    f'<div class="abs" style="left:150px;right:150px;top:0;bottom:420px;display:flex;flex-direction:column;justify-content:center">'
    f'<div class="mono" style="font-size:64px;font-weight:600;color:#FF331F;margin-bottom:70px">linux how-to · 1/6</div>'
    f'<div class="mono" style="font-size:195px;font-weight:400;line-height:1.0;letter-spacing:0.04em;text-transform:uppercase;color:#FBFBFF">Stop typing <span class="mono" style="color:#657ED4;text-decoration:line-through;text-decoration-thickness:12px;letter-spacing:-6px">ifconfig</span>.</div>'
    f'<div style="font-size:96px;font-weight:500;color:#FBFBFF;margin-top:90px;line-height:1.3">5 old Linux commands and what to type instead.</div></div>'
    f'<div class="abs" style="left:150px;right:150px;bottom:150px;display:flex;justify-content:space-between;align-items:center">{small_dark}'
    f'<div class="mono" style="font-size:52px;font-weight:600;color:#FBFBFF">swipe &#8594;</div></div>', C["night"])

term = ('<div style="background:#0D0106;border:4px solid #3626A7;overflow:hidden;margin-top:90px">'
        '<div style="height:96px;background:#3626A7;display:flex;align-items:center;gap:26px;padding:0 44px">'
        '<span style="width:30px;height:30px;background:#3626A7"></span><span style="width:30px;height:30px;background:#3626A7"></span><span style="width:30px;height:30px;background:#3626A7"></span></div>'
        '<div class="mono" style="padding:70px 72px;font-size:76px;line-height:1.55;color:#FBFBFF;white-space:pre">'
        '<span style="color:#FF331F">$</span> ip -br addr\n<span style="color:#657ED4">lo      UNKNOWN  127.0.0.1/8\neth0    UP       192.0.2.2/24</span></div></div>')
job("07-social-templates/instagram-tip-slide-2160x2700.png", 2160, 2700,
    f'<div class="abs" style="left:150px;right:150px;top:0;bottom:380px;display:flex;flex-direction:column;justify-content:center">'
    f'<div style="display:flex;align-items:center;gap:50px">{svg_inline(icon_key, "2", 2, "green")}'
    f'<div class="mono" style="font-size:56px;font-weight:600;color:{C["green_d"]}">old &#8594; new</div></div>'
    f'<div class="mono" style="font-size:124px;font-weight:400;line-height:1.1;letter-spacing:0.04em;text-transform:uppercase;color:{C["ink"]};margin-top:90px"><span class="mono" style="color:#3626A7;text-decoration:line-through;text-decoration-thickness:9px">ifconfig</span> is now <span class="mono" style="color:{C["green_d"]};white-space:nowrap">ip addr</span></div>'
    f'{term}<div style="font-size:84px;line-height:1.4;color:{C["slate"]};margin-top:90px">Add <span class="mono" style="color:{C["ink"]};font-weight:600">-br</span> for a one-line-per-interface view.</div></div>'
    f'<div class="abs" style="left:150px;right:150px;bottom:140px;display:flex;justify-content:space-between;align-items:center">{small_light}'
    f'<div class="mono" style="font-size:52px;font-weight:600;color:{C["ink"]}">save this</div></div>', C["desk"])

job("07-social-templates/shorts-reel-cover-2160x3840.png", 2160, 3840,
    patt_layer("dark", 120, 94) + f'<div class="abs" style="inset:0;background:rgba(13,1,6,.88)"></div>'
    f'<div class="abs center" style="inset:0;flex-direction:column;padding:0 170px;text-align:center">'
    f'<div class="mono" style="font-size:72px;font-weight:600;color:#FF331F;margin-bottom:90px">30-second linux</div>'
    f'<div class="mono" style="font-size:179px;font-weight:400;line-height:1.0;letter-spacing:0.04em;text-transform:uppercase;color:#FBFBFF">What&#39;s using port 80?</div>'
    f'<div class="mono" style="font-size:96px;font-weight:600;color:#0D0106;background:#FF331F;padding:36px 64px;margin-top:130px">sudo ss -tulpn</div></div>'
    f'<div class="abs center" style="left:0;right:0;bottom:300px">{svg_inline(lockup, "dark", 2.2)}</div>', C["night"])


def chip(txt, old):
    if old:
        return f'<div class="mono" style="font-size:120px;font-weight:600;color:#3626A7;background:#FBFBFF;border:6px solid #657ED4;padding:40px 80px;text-decoration:line-through;text-decoration-thickness:10px">{txt}</div>'
    return f'<div class="mono" style="font-size:120px;font-weight:600;color:#0D0106;background:{C["green_l"]};padding:40px 80px">{txt}</div>'


job("07-social-templates/x-post-image-3200x1800.png", 3200, 1800,
    patt_layer("light", 160, 124) + fade("light") +
    f'<div class="abs center" style="inset:0;flex-direction:column;gap:110px">'
    f'<div class="mono" style="font-size:96px;font-weight:400;color:{C["ink"]};letter-spacing:0.04em;text-transform:uppercase">netstat is deprecated. Use this:</div>'
    f'<div style="display:flex;align-items:center;gap:90px">{chip("netstat -tulpn", True)}<div class="mono" style="font-size:140px;color:#657ED4">&#8594;</div>{chip("ss -tulpn", False)}</div></div>'
    f'<div class="abs" style="right:130px;bottom:110px">{svg_inline(lockup, "light", 1.6)}</div>', C["desk"])

job("07-social-templates/blog-og-thumbnail-2400x1260.png", 2400, 1260,
    patt_layer("dark", 120, 94) + f'<div class="abs" style="inset:0;background:linear-gradient(90deg, rgba(13,1,6,.98) 0%, rgba(13,1,6,.93) 60%, rgba(13,1,6,.6) 100%)"></div>'
    f'<div class="abs" style="left:150px;top:0;bottom:0;width:1650px;display:flex;flex-direction:column;justify-content:center"><div>{svg_inline(lockup, "dark", 1.6)}</div>'
    f'<div class="mono" style="font-size:109px;font-weight:400;line-height:1.05;letter-spacing:0.04em;text-transform:uppercase;color:#FBFBFF;margin-top:100px">How to replace deprecated Linux commands</div>'
    f'<div style="display:flex;gap:30px;margin-top:80px">'
    f'<div class="mono" style="font-size:44px;font-weight:600;color:#0D0106;background:#FF331F;padding:16px 30px"><svg width="36" height="36" viewBox="0 0 24 24" style="vertical-align:-4px;margin-right:12px"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0D0106" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>tested on Ubuntu 24.04</div>'
    f'<div class="mono" style="font-size:44px;font-weight:500;color:#FBFBFF;border:3px solid #3626A7;padding:13px 30px">9 min read</div></div></div>'
    f'<div class="abs" style="right:150px;top:50%;transform:translateY(-50%)">{svg_inline(icon_key, "f", 4.2, "enter")}</div>', C["night"])


# ---------- logo + icon files (SVG masters and PNGs) ----------
SVGS = {}
for th in ("dark", "light"):
    inner, w, h = lockup(th, 1)
    SVGS[f"01-logo/fossnoobs-logo-{th}.svg"] = svg_doc(inner, w, h)
    SVGS[f"01-logo/fossnoobs-logo-{th}-on-bg.svg"] = svg_doc(inner, w, h, pad=60, bg=C["night"] if th == "dark" else C["desk"])
for nm, col in (("ink", C["ink"]), ("white", "#FBFBFF")):
    SVGS[f"01-logo/fossnoobs-wordmark-{nm}.svg"] = svg_doc(*wordmark(col, 1, True))
for v, (fn, args) in {"enter": (mark, ("green",)), "green": (icon_key, ("f", 1, "green")), "dark": (mark, ("dark",)), "light": (mark, ("light",))}.items():
    inner, w, h = fn(1, *args) if fn is mark else fn(*args)
    SVGS[f"02-icons-favicons/fossnoobs-icon-{v}.svg"] = svg_doc(inner, w, h)
_i, _w, _h = mark(1, "green")
SVGS["02-icons-favicons/favicon.svg"] = svg_doc(_i, _w, _h)
SVGS["02-icons-favicons/apple-touch-icon.svg"] = svg_doc(_i, _w, _h)
_m, _s, _ = mark(0.8, "green")
SVGS["02-icons-favicons/icon-maskable.svg"] = svg_doc(f'<rect width="150" height="150" fill="{C["green"]}"/><g transform="translate(27 27)">{_m}</g>', 150, 150)

for path, doc in SVGS.items():
    w = int(float(doc.split('width="')[1].split('"')[0])); h = int(float(doc.split('height="')[1].split('"')[0]))
    big = 3840 if path.startswith("01-logo") else 4096
    sc = big / max(w, h)
    png = path.replace(".svg", f"-{big}.png") if "fossnoobs-" in path else None
    if png:
        JOBS.append((png, int(w * sc), int(h * sc), page(int(w * sc), int(h * sc), f'<div style="width:100%;height:100%">{doc.replace("<svg ", "<svg style=\"width:100%;height:100%;display:block\" ", 1)}</div>', "transparent")))
JOBS.append(("02-icons-favicons/favicon-master-4096.png", 4096, 4096, page(4096, 4096, SVGS["02-icons-favicons/favicon.svg"].replace("<svg ", '<svg style="width:100%;height:100%;display:block" ', 1), "transparent")))
JOBS.append(("02-icons-favicons/icon-maskable-master.png", 1024, 1024, page(1024, 1024, SVGS["02-icons-favicons/icon-maskable.svg"].replace("<svg ", '<svg style="width:100%;height:100%;display:block" ', 1), "transparent")))


def finish_icons():
    from PIL import Image
    d = OUT / "02-icons-favicons"
    m = Image.open(d / "favicon-master-4096.png").convert("RGBA")
    for n, s in (("favicon-16.png", 16), ("favicon-32.png", 32), ("apple-touch-icon-180.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)):
        m.resize((s, s), Image.LANCZOS).save(d / n)
    m.resize((48, 48), Image.LANCZOS).save(d / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    Image.open(d / "icon-maskable-master.png").convert("RGBA").resize((512, 512), Image.LANCZOS).save(d / "icon-maskable-512.png")
    (d / "icon-maskable-master.png").unlink()


if __name__ == "__main__":
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None)
        for path, w, h, html in JOBS:
            out = OUT / path
            out.parent.mkdir(parents=True, exist_ok=True)
            tmp = pathlib.Path("/tmp/render.html")
            tmp.write_text(html)
            pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            pg.goto(tmp.as_uri())
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(250)
            pg.screenshot(path=str(out), omit_background=True)
            pg.close()
            print("ok", path)
        b.close()
    for path, doc in SVGS.items():
        (OUT / path).write_text(doc)
        print("ok", path)
    finish_icons()

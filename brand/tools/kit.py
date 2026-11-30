"""fossnoobs brand kit: logo SVG builders (text converted to outlines)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

import os
_FONTS = {}


def _load(weight="Bold"):
    if weight not in _FONTS:
        f = TTFont(os.path.join(os.path.dirname(__file__), "..", "fonts", f"IBMPlexMono-{weight}.woff2"))
        _FONTS[weight] = (f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm)
    return _FONTS[weight]

C = {
    # The palette (Dec 2026): only these five colours.
    "blue": "#3626A7", "black": "#0D0106", "lblue": "#657ED4", "orange": "#FF331F", "white": "#FBFBFF",
    # Role names kept from the old palette so templates keep working; each maps onto the five above.
    "ink": "#0D0106",        # text on light grounds
    "night": "#0D0106",      # dark backgrounds
    "night2": "#0D0106",
    "line": "#3626A7",       # hairlines on black
    "face": "#FBFBFF",
    "edge": "#657ED4",
    "desk": "#FBFBFF",       # light background
    "green": "#FF331F",      # brand action colour (was Enter Green): the mark, primary chips
    "green_d": "#3626A7",    # accent text on light
    "green_s": "#3626A7",
    "green_l": "#FF331F",    # accent on dark
    "slate": "#3626A7",
    "dface": "#0D0106",
    "dedge": "#3626A7",
    "dshadow": "#0D0106",
}


def text_path(s, size, x, y_baseline, tracking=0.0, weight="Bold"):
    """Outlined text. Returns (svg path d, advance width, (xmin, ymin, xmax, ymax) in output coords)."""
    _gs, _cmap, _upm = _load(weight)
    scale = size / _upm
    pen = SVGPathPen(_gs)
    bpen = BoundsPen(_gs)
    cx = 0.0
    for ch in s:
        g = _cmap[ord(ch)]
        t = (scale, 0, 0, -scale, x + cx, y_baseline)
        _gs[g].draw(TransformPen(pen, t))
        _gs[g].draw(TransformPen(bpen, t))
        cx += _gs[g].width * scale + tracking
    return pen.getCommands(), cx - tracking, bpen.bounds


def text_metrics(s, size, tracking=0.0, weight="Bold"):
    _, w, b = text_path(s, size, 0, 0, tracking, weight)
    return w, b  # b: ymin (negative = above baseline), ymax


def keycap(x, y, w, h, face, edge, shadow, r=22, border=2, lip=12):
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{shadow}"/>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h - lip + border}" rx="{r}" fill="{edge}"/>'
        f'<rect x="{x + border}" y="{y + border}" width="{w - 2 * border}" height="{h - lip - border}" rx="{r - border}" fill="{face}"/>'
    )


def enter_arrow(cx, cy, s, color, sw):
    """Return-key arrow (down then left) centred on cx, cy; s = overall size."""
    x1, y1 = cx + s * 0.32, cy - s * 0.34
    y2 = cy + s * 0.18
    x2 = cx - s * 0.34
    a = s * 0.2
    return (
        f'<path d="M{x1:.1f} {y1:.1f}V{y2:.1f}H{x2:.1f}" fill="none" stroke="{color}" stroke-width="{sw:.1f}" '
        f'stroke-linecap="round" stroke-linejoin="round"/>'
        f'<path d="M{x2 + a:.1f} {y2 - a:.1f}L{x2:.1f} {y2:.1f}L{x2 + a:.1f} {y2 + a:.1f}" fill="none" stroke="{color}" '
        f'stroke-width="{sw:.1f}" stroke-linecap="round" stroke-linejoin="round"/>'
    )


def centred_text(s, size, box_x, box_y, box_w, box_h, color, tracking=0.0, weight="Bold"):
    w, (xmin, ymin, xmax, ymax) = text_metrics(s, size, tracking, weight)
    tx = box_x + (box_w - w) / 2
    # centre the ink bounds vertically
    by = box_y + (box_h - (ymax - ymin)) / 2 - ymin
    d, _, _ = text_path(s, size, tx, by, tracking, weight)
    return f'<path d="{d}" fill="{color}"/>'


def flat_arrow(x, y, s, color, sw):
    """Square-cornered return arrow inside an s x s box at (x, y)."""
    x1, y1 = x + s * 0.70, y + s * 0.24
    y2 = y + s * 0.60
    x2 = x + s * 0.27
    a = s * 0.16
    st = f'fill="none" stroke="{color}" stroke-width="{sw:.1f}" stroke-linejoin="miter" stroke-miterlimit="10"'
    return (f'<path d="M{x1:.1f} {y1:.1f}V{y2:.1f}H{x2 + sw * 0.6:.1f}" {st} stroke-linecap="butt"/>'
            f'<path d="M{x2 + a:.1f} {y2 - a:.1f}L{x2:.1f} {y2:.1f}L{x2 + a:.1f} {y2 + a:.1f}" {st} stroke-linecap="square"/>')


def mark(unit=1.0, variant="green"):
    """Flat brand mark: a square with the return arrow. variant: green | dark | light | outline."""
    s = 120 * unit
    bg, fg, border = {"green": (C["orange"], C["black"], None), "dark": (C["black"], C["orange"], C["blue"]),
                      "light": (C["white"], C["blue"], C["lblue"]), "outline": (None, C["orange"], C["orange"])}[variant]
    parts = []
    if bg:
        parts.append(f'<rect width="{s:.1f}" height="{s:.1f}" fill="{bg}"/>')
    if border:
        bw = 3 * unit
        parts.append(f'<rect x="{bw/2:.1f}" y="{bw/2:.1f}" width="{s-bw:.1f}" height="{s-bw:.1f}" fill="none" stroke="{border}" stroke-width="{bw:.1f}"/>')
    parts.append(flat_arrow(0, 0, s, fg, 11 * unit))
    return "".join(parts), s, s


NAME = "FOSSNOOBS"


def _name(color, unit, x, h):
    size = 52 * unit
    tr = size * 0.24
    w, (xmin, ymin, xmax, ymax) = text_metrics(NAME, size, tr, "Medium")
    by = (h - (ymax - ymin)) / 2 - ymin
    d, _, _ = text_path(NAME, size, x, by, tr, "Medium")
    return f'<path d="{d}" fill="{color}"/>', w


def lockup(theme="light", unit=1.0):
    """Primary logo (flat): green mark + FOSSNOOBS in spaced Plex Mono capitals. Returns (inner svg, width, height)."""
    m, s, _ = mark(unit, "green")
    ink = C["ink"] if theme == "light" else C["white"]
    name, w = _name(ink, unit * 1.3, s + 36 * unit, s)
    return m + name, s + 36 * unit + w, s


def icon_key(letter="f", unit=1.0, variant="green"):
    """Square app icon, flat. variant: enter (arrow on green) | green (letter on green) | light | dark."""
    if variant in ("enter",):
        return mark(unit, "green")
    s = 120 * unit
    bg, fg = {"green": (C["orange"], C["black"]), "light": (C["white"], C["blue"]), "dark": (C["black"], C["orange"])}[variant]
    return (f'<rect width="{s:.1f}" height="{s:.1f}" fill="{bg}"/>'
            + centred_text(letter, 74 * unit, 0, 0, s, s, fg, 0, "Medium")), s, s


def wordmark(color, unit=1.0, with_enter=True):
    """FOSSNOOBS in spaced capitals, optional small square mark in front."""
    h = 60 * unit
    if not with_enter:
        name, w = _name(color, unit, 0, h)
        return name, w, h
    m, s, _ = mark(unit * 0.5, "green")
    name, w = _name(color, unit, s + 22 * unit, h)
    return f'<g transform="translate(0 {(h-s)/2:.1f})">{m}</g>' + name, s + 22 * unit + w, h


def svg_doc(inner, w, h, pad=0, bg=None, title="fossnoobs"):
    W, H = w + 2 * pad, h + 2 * pad
    bgr = f'<rect width="{W:.1f}" height="{H:.1f}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.1f} {H:.1f}" width="{W:.0f}" height="{H:.0f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{bgr}<g transform=\"translate({pad},{pad})\">{inner}</g></svg>"
    )

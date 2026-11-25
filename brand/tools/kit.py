"""fossnoobs brand kit: logo SVG builders (text converted to outlines)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

import os
FONT_PATH = os.path.join(os.path.dirname(__file__), "..", "fonts", "IBMPlexMono-Bold.woff2")
_font = TTFont(FONT_PATH)
_gs = _font.getGlyphSet()
_cmap = _font.getBestCmap()
_upm = _font["head"].unitsPerEm

C = {
    "ink": "#1E293B",        # Key Ink: primary text
    "night": "#0F172A",      # dark backgrounds
    "night2": "#162033",
    "face": "#F8FAFC",       # Keycap White
    "edge": "#94A3B8",       # Keycap Edge
    "desk": "#E2E8F0",       # Desk Grey
    "green": "#16A34A",      # Enter Green
    "green_d": "#15803D",    # Enter Green Deep (text on light)
    "green_s": "#166534",    # Enter Shadow
    "green_l": "#4ADE80",    # Enter Glow (text on dark)
    "slate": "#475569",
    "dface": "#1E293B",      # dark keycap face
    "dedge": "#334155",
    "dshadow": "#0B1220",
}


def text_path(s, size, x, y_baseline, tracking=0.0):
    """Outlined text. Returns (svg path d, advance width, (xmin, ymin, xmax, ymax) in output coords)."""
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


def text_metrics(s, size, tracking=0.0):
    _, w, b = text_path(s, size, 0, 0, tracking)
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


def centred_text(s, size, box_x, box_y, box_w, box_h, color, tracking=0.0):
    w, (xmin, ymin, xmax, ymax) = text_metrics(s, size, tracking)
    tx = box_x + (box_w - w) / 2
    # centre the ink bounds vertically
    by = box_y + (box_h - (ymax - ymin)) / 2 - ymin
    d, _, _ = text_path(s, size, tx, by, tracking)
    return f'<path d="{d}" fill="{color}"/>'


def lockup(theme="light", unit=1.0):
    """Primary logo: name keycap + green Enter key. Returns (inner svg, width, height)."""
    h = 120 * unit
    pad = 44 * unit
    size = 60 * unit
    tracking = -1 * unit
    w_text, _ = text_metrics("fossnoobs", size, tracking)
    kw = w_text + 2 * pad
    gap = 14 * unit
    ew = 120 * unit
    if theme == "light":
        face, edge, shadow, ink = C["face"], C["edge"], C["edge"], C["ink"]
    else:
        face, edge, shadow, ink = C["dface"], C["dedge"], C["dshadow"], C["face"]
    r, b, lip = 22 * unit, 2 * unit, 12 * unit
    parts = [keycap(0, 0, kw, h, face, edge, shadow, r, b, lip)]
    parts.append(centred_text("fossnoobs", size, 0, b, kw, h - lip - b, ink, tracking))
    ex = kw + gap
    parts.append(keycap(ex, 0, ew, h, C["green"], C["green_d"], C["green_s"], r, b, lip))
    parts.append(enter_arrow(ex + ew / 2, (h - lip) / 2 + b / 2, 52 * unit, "#FFFFFF", 9 * unit))
    return "".join(parts), kw + gap + ew, h


def icon_key(letter="f", unit=1.0, variant="green"):
    """Square keycap icon. variant: green (white letter) | light | dark | enter."""
    s = 120 * unit
    r, b, lip = 26 * unit, 2 * unit, 12 * unit
    if variant == "green" or variant == "enter":
        face, edge, sh, fg = C["green"], C["green_d"], C["green_s"], "#FFFFFF"
    elif variant == "light":
        face, edge, sh, fg = C["face"], C["edge"], C["edge"], C["ink"]
    else:
        face, edge, sh, fg = C["dface"], C["dedge"], C["dshadow"], C["green_l"]
    parts = [keycap(0, 0, s, s, face, edge, sh, r, b, lip)]
    if variant == "enter":
        parts.append(enter_arrow(s / 2, (s - lip) / 2 + b / 2, 56 * unit, fg, 10 * unit))
    else:
        parts.append(centred_text(letter, 78 * unit, 0, b, s, s - lip - b, fg))
    return "".join(parts), s, s


def wordmark(color, unit=1.0, with_enter=True):
    size = 60 * unit
    tracking = -1 * unit
    w, (xmin, ymin, xmax, ymax) = text_metrics("fossnoobs", size, tracking)
    hgt = ymax - ymin
    d, _, _ = text_path("fossnoobs", size, 0, -ymin, tracking)
    parts = [f'<path d="{d}" fill="{color}"/>']
    total = w
    if with_enter:
        g = 22 * unit
        s = hgt
        parts.append(enter_arrow(w + g + s * 0.5, hgt * 0.5 + hgt * 0.05, s * 0.9, C["green"], 7 * unit))
        total = w + g + s
    return "".join(parts), total, hgt


def svg_doc(inner, w, h, pad=0, bg=None, title="fossnoobs"):
    W, H = w + 2 * pad, h + 2 * pad
    bgr = f'<rect width="{W:.1f}" height="{H:.1f}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.1f} {H:.1f}" width="{W:.0f}" height="{H:.0f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{bgr}<g transform=\"translate({pad},{pad})\">{inner}</g></svg>"
    )

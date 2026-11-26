"""Paths, schedule and environment for the weekly tips pipeline."""
import datetime as dt
import os
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]          # repo root
PIPE = ROOT / "pipeline"
QUEUE = PIPE / "queue" / "ideas.yml"
OUT = PIPE / "out"
WEB_SOCIAL = ROOT / "web" / "public" / "social"             # media ships with the site
BRAND_TOOLS = ROOT / "brand" / "tools"

SITE = "https://fossnoobs.com"
# Buffer fetches media from a public URL. fossnoobs.pages.dev serves the same files but sits outside the
# fossnoobs.com zone's bot rules, which can block API fetchers (Buffer's "Hosting Media" guide warns about this).
MEDIA_BASE = os.environ.get("MEDIA_BASE_URL", "https://fossnoobs.pages.dev")

TIPS_PER_WEEK = 7
MAX_PER_FORMAT = 2
BUFFER_QUEUE_CAP = 10                                        # Buffer Free: 10 scheduled posts per channel

# One post per channel per day, Monday..Sunday of the batch week. Times are UTC.
# 13:30 UTC = 19:00 IST = 08:30 New York = 13:30 London.
SLOTS_UTC = {"instagram": (13, 30), "twitter": (14, 30), "youtube": (15, 30)}

FORMAT_LABEL = {
    "one-command": "one command",
    "old-vs-new": "old → new",
    "fix-it": "fix it",
    "switching": "switching to linux",
    "quiz": "quick quiz",
}


# Short category names, matching the site nav (web/lib/site.ts navLabel), lowercased for slides
CATEGORY_LABEL = {
    "command-line": "command line", "fix-it": "fix it", "switching": "switching", "apps": "apps",
    "homelab": "homelab", "distros": "distros", "desktop": "desktop", "hardware-drivers": "hardware",
    "networking": "networking", "security-privacy": "security", "shell-scripting": "scripting", "gaming": "gaming",
}


def batch_monday(today: dt.date | None = None) -> dt.date:
    """The Monday the batch starts posting: the next Monday after `today` (today if it's Monday)."""
    today = today or dt.datetime.now(dt.timezone.utc).date()
    return today + dt.timedelta(days=(7 - today.weekday()) % 7)


def week_id(monday: dt.date) -> str:
    y, w, _ = monday.isocalendar()
    return f"{y}-W{w:02d}"


def week_dir(week: str) -> pathlib.Path:
    return OUT / week


def monday_of(week: str) -> dt.date:
    y, w = week.split("-W")
    return dt.date.fromisocalendar(int(y), int(w), 1)


def published_categories() -> set[str]:
    """Categories with at least one non-draft post in web/content/posts."""
    import re
    cats = set()
    for f in (ROOT / "web" / "content" / "posts").glob("*.mdx"):
        head = f.read_text().split("---", 2)[1] if f.read_text().startswith("---") else ""
        if re.search(r"^draft:\s*true", head, re.M):
            continue
        m = re.search(r"^category:\s*['\"]?([\w-]+)", head, re.M)
        if m:
            cats.add(m.group(1))
    return cats


def category_url(category: str, source: str) -> str:
    """Link to the tip's category, or to /blog while that category has no posts (no empty landing pages)."""
    path = f"/category/{category}" if category in published_categories() else "/blog"
    return f"{SITE}{path}?utm_source={source}&utm_medium=social&utm_campaign=tips"

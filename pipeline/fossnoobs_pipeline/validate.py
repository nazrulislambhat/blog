"""Checks a tips draft against the schema in prompts/tips.md before anything runs."""
import re

FORMATS = {"one-command", "old-vs-new", "fix-it", "switching", "quiz"}
BANNED = re.compile(r"\b(simply|just|obviously|ultimate|insane|unlock|master|game.?changer)\b", re.I)
DANGEROUS = re.compile(r"rm\s+-rf\s+/(\s|$)|mkfs|dd\s+if=|:\(\)\s*\{|curl[^|]*\|\s*(sudo\s+)?(ba)?sh|chmod\s+-R\s+777\s+/")


def problems(tip: dict) -> list[str]:
    p = []
    req = ["idea_id", "format", "category", "image", "hook", "steps", "expect", "explain", "bonus",
           "x_post", "ig_caption", "yt_title", "yt_description"]
    p += [f"missing {k}" for k in req if not tip.get(k)]
    if p:
        return p
    if tip["format"] not in FORMATS:
        p.append(f"unknown format {tip['format']}")
    if len(tip["hook"]) > 60:
        p.append(f"hook is {len(tip['hook'])} chars (max 60)")
    if not 1 <= len(tip["steps"]) <= 3:
        p.append("needs 1-3 steps")
    for s in tip["steps"]:
        if not s.get("cmd"):
            p.append("step without cmd")
        elif DANGEROUS.search(s["cmd"]):
            p.append(f"dangerous command: {s['cmd']}")
        if s.get("cmd", "").startswith("sudo "):
            p.append("steps run as root: drop sudo and mention it in `say`")
    for line in tip.get("setup", []):
        if DANGEROUS.search(line):
            p.append(f"dangerous setup line: {line}")
    if not 2 <= len(tip["explain"]) <= 3 or any(len(e) > 110 for e in tip["explain"]):
        p.append("explain needs 2-3 bullets of <= 110 chars")
    if len(tip["bonus"]) > 120:
        p.append("bonus over 120 chars")
    if len(tip["x_post"].replace("{link}", "x" * 23)) > 280:      # X counts every link as 23 chars
        p.append("x_post over 280 chars")
    if len(tip["yt_title"]) > 90:
        p.append("yt_title over 90 chars")
    if tip["ig_caption"].count("#") > 5:
        p.append("more than 5 hashtags")
    if tip["format"] == "old-vs-new" and not tip.get("old", {}).get("cmd"):
        p.append("old-vs-new needs old.cmd")
    if tip["format"] == "fix-it":
        if not tip.get("error"):
            p.append("fix-it needs error")
        if not tip["steps"][0].get("expect_fail"):
            p.append("fix-it step 1 must have expect_fail: true")
    if tip["format"] == "quiz":
        q = tip.get("quiz") or {}
        if len(q.get("options", [])) != 3 or q.get("answer") not in (0, 1, 2):
            p.append("quiz needs 3 options and answer 0-2")
    for field in ("hook", "yt_title", "x_post", "ig_caption", "explain", "bonus"):
        val = " ".join(tip[field]) if isinstance(tip[field], list) else tip[field]
        m = BANNED.search(val)
        if m:
            p.append(f"brand voice: '{m.group(0)}' in {field}")
    # Brand spelling: FossNoobs in sentences, FOSSNOOBS standalone, fossnoobs only in handles/URLs.
    if re.search(r"\bFossnoobs\b|\bFOSSnoobs\b|\bFoss Noobs\b", " ".join(str(v) for v in tip.values())):
        p.append("brand is written FossNoobs (or FOSSNOOBS standalone)")
    return p

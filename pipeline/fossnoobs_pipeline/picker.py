"""Pick this week's ideas from queue/ideas.yml and write out/<week>/brief.json."""
import collections
import json

import yaml

from . import config


def load_queue():
    return yaml.safe_load(config.QUEUE.read_text())["ideas"]


def pick(ideas, n=config.TIPS_PER_WEEK, max_per_format=config.MAX_PER_FORMAT):
    """Unused docker-testable ideas, at most `max_per_format` per format, rotating categories.

    Order is round-robin over formats so the week mixes pillars; within a format the queue order wins
    (the top of each section is the next one up). No two picks share a category while others are free.
    """
    pool = [i for i in ideas if i.get("status", "idea") == "idea" and i.get("test") == "docker"]
    by_format = collections.OrderedDict()
    for i in pool:
        by_format.setdefault(i["format"], []).append(i)
    picked, used_cats, per_format = [], set(), collections.Counter()
    while len(picked) < n and any(by_format.values()):
        progressed = False
        for fmt, items in by_format.items():
            if len(picked) >= n or per_format[fmt] >= max_per_format or not items:
                continue
            choice = next((i for i in items if i["category"] not in used_cats), items[0])
            items.remove(choice)
            picked.append(choice)
            used_cats.add(choice["category"])
            per_format[fmt] += 1
            progressed = True
        if not progressed:                       # every format hit its cap: relax it
            max_per_format += 1
    return picked


def write_brief(week, picks):
    d = config.week_dir(week)
    d.mkdir(parents=True, exist_ok=True)
    brief = {
        "week": week,
        "starts": config.monday_of(week).isoformat(),
        "ideas": [{**i, "image": i.get("image", "ubuntu:24.04")} for i in picks],
    }
    (d / "brief.json").write_text(json.dumps(brief, indent=2, ensure_ascii=False))
    return d / "brief.json"


def mark_used(week, idea_ids):
    """Set status: used-<week> on the ideas that were actually queued. Keeps the file's comments and layout."""
    text = config.QUEUE.read_text()
    for iid in idea_ids:
        start = text.find(f"id: {iid},")
        if start < 0:
            continue
        end = text.find("\n", start)
        line = text[start:end].replace("status: idea", f"status: used-{week}")
        text = text[:start] + line + text[end:]
    config.QUEUE.write_text(text)

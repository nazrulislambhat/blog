#!/usr/bin/env python3
"""fossnoobs weekly tips pipeline.

  python pipeline/run.py pick                 # choose 7 ideas -> out/<week>/brief.json
  (Claude writes out/<week>/tips.draft.json from prompts/tips.md)
  python pipeline/run.py test [--backend local]   # validate + run every command -> tips.json, dropped.json
  python pipeline/run.py render               # carousel, X image, Short -> out/<week>/media/<n>/
  python pipeline/run.py publish              # copy media to web/public/social/<week>/ (deployed with the site)
  python pipeline/run.py queue [--live]       # Buffer (dry run unless --live)
  python pipeline/run.py notify               # Telegram + email preview
  python pipeline/run.py mark                 # mark queued ideas as used in queue/ideas.yml

Every command takes --week 2026-W49 (default: the batch starting next Monday).
"""
import argparse
import datetime as dt
import json
import pathlib
import shutil
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from fossnoobs_pipeline import buffer, config, notify, picker, render, tester, validate  # noqa: E402


def load(path):
    return json.loads(pathlib.Path(path).read_text())


def save(path, data):
    pathlib.Path(path).write_text(json.dumps(data, indent=2, ensure_ascii=False))


def cmd_pick(a):
    ideas = picker.load_queue()
    picks = picker.pick(ideas)
    path = picker.write_brief(a.week, picks)
    print(f"{path}: {len(picks)} ideas")
    for i in picks:
        print(f"  {i['id']:6} {i['format']:12} {i['category']:16} {i['hook']}")


def cmd_test(a):
    d = config.week_dir(a.week)
    draft = load(d / "tips.draft.json")
    ok, dropped = [], []
    for tip in draft["tips"]:
        probs = validate.problems(tip)
        if probs:
            dropped.append({"idea_id": tip.get("idea_id"), "reason": "; ".join(probs)})
            print(f"  x {tip.get('idea_id')}: {'; '.join(probs)}")
            continue
        good, reason = tester.run_tip(tip, backend=a.backend)
        if good:
            ok.append(tip)
            print(f"  ✓ {tip['idea_id']}: {tip['hook']}")
        else:
            dropped.append({"idea_id": tip["idea_id"], "reason": reason})
            print(f"  x {tip['idea_id']}: {reason}")
    save(d / "tips.json", {"week": a.week, "tested": dt.date.today().isoformat(), "tips": ok})
    save(d / "dropped.json", dropped)
    print(f"{len(ok)} passed, {len(dropped)} dropped")
    if not ok:
        sys.exit(1)


def cmd_render(a):
    d = config.week_dir(a.week)
    data = load(d / "tips.json")
    date_str = dt.date.fromisoformat(data["tested"]).strftime("%b %Y")
    covers = []
    for i, tip in enumerate(data["tips"], 1):
        if a.only and str(i) not in a.only.split(","):
            continue
        out = d / "media" / str(i)
        files = render.render_tip(tip, out, date_str, with_short=not a.no_short)
        covers.append(out / files["instagram"][0])
        print(f"  {i}: {len(files['instagram'])} slides, x.png{', short.mp4' if files['short'] else ''}")
    if covers:
        contact_sheet(covers, d / "week.jpg")


def contact_sheet(covers, path):
    from PIL import Image
    ims = [Image.open(c).convert("RGB").resize((360, 450)) for c in covers]
    sheet = Image.new("RGB", (360 * min(4, len(ims)), 450 * ((len(ims) + 3) // 4)), "#0F172A")
    for k, im in enumerate(ims):
        sheet.paste(im, ((k % 4) * 360, (k // 4) * 450))
    sheet.save(path, quality=85)


def require_docker_tested(week):
    """Local-backend output shows the dev machine (its ports, interfaces, processes). Never ship it."""
    tips = load(config.week_dir(week) / "tips.json")["tips"]
    bad = [t["idea_id"] for t in tips if t.get("tested", {}).get("backend") != "docker"]
    if bad:
        sys.exit(f"refusing: {', '.join(bad)} were not tested in Docker. Re-run `test` without --backend local.")


def cmd_publish(a):
    require_docker_tested(a.week)
    d = config.week_dir(a.week)
    dest = config.WEB_SOCIAL / a.week
    if dest.exists():
        shutil.rmtree(dest)
    for tipdir in sorted((d / "media").iterdir()):
        files = load(tipdir / "files.json")
        names = files["instagram"] + [files["x"]] + ([files["short"]] if files.get("short") else [])
        (dest / tipdir.name).mkdir(parents=True, exist_ok=True)
        for n in names:
            shutil.copy2(tipdir / n, dest / tipdir.name / n)
    print(f"media -> {dest.relative_to(config.ROOT)} (served at {config.MEDIA_BASE}/social/{a.week}/)")


def cmd_queue(a):
    if a.live:
        require_docker_tested(a.week)
    d = config.week_dir(a.week)
    tips = load(d / "tips.json")["tips"]
    results = buffer.queue_week(a.week, tips, live=a.live)
    save(d / "queue.json", results)
    for r in results:
        print(f"  tip {r['tip']} {r['service']:9} {r['dueAt']}  {r['status']}")


def cmd_notify(a):
    d = config.week_dir(a.week)
    tips = load(d / "tips.json")["tips"]
    results = load(d / "queue.json") if (d / "queue.json").exists() else []
    dropped = load(d / "dropped.json") if (d / "dropped.json").exists() else []
    text = notify.summary_text(a.week, tips, results, dropped)
    sheet = [d / "week.jpg"] if (d / "week.jpg").exists() else []
    print(text)
    print("telegram:", notify.telegram(text, sheet))
    print("email:", notify.email(f"fossnoobs tips {a.week}: {len(tips)} queued", text, sheet))


def cmd_mark(a):
    d = config.week_dir(a.week)
    results = load(d / "queue.json")
    tips = load(d / "tips.json")["tips"]
    queued = {tips[r["tip"] - 1]["idea_id"] for r in results if r["status"] == "queued"}
    picker.mark_used(a.week, sorted(queued))
    print(f"marked used: {', '.join(sorted(queued)) or 'none'}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--week", default=config.week_id(config.batch_monday()))
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("pick")
    t = sub.add_parser("test"); t.add_argument("--backend", choices=["docker", "local"], default="docker")
    r = sub.add_parser("render"); r.add_argument("--no-short", action="store_true"); r.add_argument("--only")
    sub.add_parser("publish")
    q = sub.add_parser("queue"); q.add_argument("--live", action="store_true")
    sub.add_parser("notify")
    sub.add_parser("mark")
    a = p.parse_args()
    globals()[f"cmd_{a.cmd}"](a)


if __name__ == "__main__":
    main()

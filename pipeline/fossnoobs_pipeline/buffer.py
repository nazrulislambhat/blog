"""Queues a week of tips in Buffer through its GraphQL API (https://developers.buffer.com).

One post per channel per day:
- Instagram: carousel of the slides
- X: text + image
- YouTube: Short (video)

Free plan rules we respect: 3 channels, at most 10 scheduled posts per channel (checked before queueing),
1,000 API requests per channel per 30 days (a week uses about 30).
Dry run (the default) prints every mutation instead of sending it.
"""
import datetime as dt
import json
import os
import urllib.request

from . import config

API = "https://api.buffer.com"


class BufferError(RuntimeError):
    pass


def gql(query, variables=None, key=None):
    key = key or os.environ["BUFFER_API_KEY"]
    req = urllib.request.Request(API, data=json.dumps({"query": query, "variables": variables or {}}).encode(),
                                 headers={"Content-Type": "application/json", "Authorization": f"Bearer {key}"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = json.loads(r.read())
    if data.get("errors"):
        raise BufferError(json.dumps(data["errors"])[:500])
    return data["data"]


def channels():
    """{service: channel_id} for the first organization (or BUFFER_ORG_ID)."""
    org = os.environ.get("BUFFER_ORG_ID")
    if not org:
        orgs = gql("query { account { organizations { id name } } }")["account"]["organizations"]
        if not orgs:
            raise BufferError("no Buffer organization on this key")
        org = orgs[0]["id"]
    chans = gql("query($o: OrganizationId!) { channels(input: {organizationId: $o}) { id name service isDisconnected } }",
                {"o": org})["channels"]
    out = {}
    for c in chans:
        if not c.get("isDisconnected") and c["service"] in config.SLOTS_UTC and c["service"] not in out:
            out[c["service"]] = c["id"]
    return org, out


def scheduled_count(org, channel_id):
    q = """query($o: OrganizationId!, $c: [ChannelId!]) {
      posts(input: {organizationId: $o, filter: {status: [scheduled], channelIds: $c}}) { edges { node { id } } } }"""
    try:
        return len(gql(q, {"o": org, "c": [channel_id]})["posts"]["edges"])
    except BufferError as e:                       # filter shape changed: fail safe, assume full
        print(f"  ! could not count scheduled posts ({e}); assuming queue is full")
        return config.BUFFER_QUEUE_CAP


CREATE = """mutation($input: CreatePostInput!) {
  createPost(input: $input) {
    ... on PostActionSuccess { post { id dueAt } }
    ... on MutationError { message }
  }
}"""


def due_at(week, day_index, service):
    h, m = config.SLOTS_UTC[service]
    d = config.monday_of(week) + dt.timedelta(days=day_index)
    return dt.datetime(d.year, d.month, d.day, h, m, tzinfo=dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def published_files(week, n, live=True):
    """Media as published in web/public/social/<week>/<n>/ (what Buffer will fetch).
    A dry run may fall back to the unpublished render in out/<week>/media/<n>/."""
    d = config.WEB_SOCIAL / week / str(n)
    if not d.exists() and not live:
        d = config.week_dir(week) / "media" / str(n)
    if not d.exists():
        raise FileNotFoundError(f"{d} missing: run `publish` and deploy first")
    ig = sorted((p.name for p in d.glob("ig-*.jpg")), key=lambda x: int(x[3:-4]))
    return {"instagram": ig, "x": "x.png", "short": "short.mp4" if (d / "short.mp4").exists() else None}


def media_url(week, tip_index, name):
    return f"{config.MEDIA_BASE}/social/{week}/{tip_index + 1}/{name}"


def post_inputs(week, i, tip, files, chans):
    """The three createPost inputs for tip i (day i of the week)."""
    base = {"schedulingType": "automatic", "mode": "customScheduled", "needsApproval": False, "aiAssisted": True,
            "source": "fossnoobs-pipeline"}
    out = []
    if "instagram" in chans:
        out.append(("instagram", {**base, "channelId": chans["instagram"], "dueAt": due_at(week, i, "instagram"),
                    "text": tip["ig_caption"].replace("{link}", "fossnoobs.com"),
                    "assets": [{"image": {"url": media_url(week, i, f)}} for f in files["instagram"]],
                    "metadata": {"instagram": {"type": "carousel", "shouldShareToFeed": True}}}))
    if "twitter" in chans:
        out.append(("twitter", {**base, "channelId": chans["twitter"], "dueAt": due_at(week, i, "twitter"),
                    "text": tip["x_post"].replace("{link}", config.category_url(tip["category"], "x")),
                    "assets": [{"image": {"url": media_url(week, i, files["x"])}}]}))
    if "youtube" in chans and files.get("short"):
        desc = tip["yt_description"].replace("{link}", config.category_url(tip["category"], "youtube"))
        out.append(("youtube", {**base, "channelId": chans["youtube"], "dueAt": due_at(week, i, "youtube"),
                    "text": desc,
                    "assets": [{"video": {"url": media_url(week, i, files["short"])}}],
                    "metadata": {"youtube": {"title": tip["yt_title"], "type": "short", "privacy": "public",
                                             "categoryId": "28", "madeForKids": False, "notifySubscribers": True}}}))
    return out


def queue_week(week, tips, live=False):
    """Returns a list of result dicts. In dry run nothing is sent."""
    if live:
        org, chans = channels()
        room = {s: config.BUFFER_QUEUE_CAP - scheduled_count(org, cid) for s, cid in chans.items()}
    else:
        chans = {s: f"<{s}-channel-id>" for s in config.SLOTS_UTC}
        room = {s: config.BUFFER_QUEUE_CAP for s in chans}
    results = []
    for i, tip in enumerate(tips):
        files = published_files(week, i + 1, live)
        for service, inp in post_inputs(week, i, tip, files, chans):
            r = {"tip": i + 1, "service": service, "dueAt": inp["dueAt"]}
            if room[service] <= 0:
                r["status"] = "skipped: Buffer queue full (Free plan = 10 per channel)"
            elif not live:
                r["status"], r["input"] = "dry-run", inp
            else:
                res = gql(CREATE, {"input": inp})["createPost"]
                if "post" in res:
                    r["status"], r["id"] = "queued", res["post"]["id"]
                    room[service] -= 1
                else:
                    r["status"] = "error: " + res.get("message", "unknown")
            results.append(r)
    return results

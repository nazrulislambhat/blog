# pipeline: weekly social tips (M2)

Every Sunday 00:30 UTC, `.github/workflows/weekly-tips.yml` makes 7 tested Linux tips and queues them in Buffer:
one Instagram carousel, one X post and one YouTube Short per day, Monday to Sunday.

```
queue/ideas.yml ──pick──▶ out/<week>/brief.json
                           │  Claude (prompts/tips.md) writes copy + commands, never output
                           ▼
                  out/<week>/tips.draft.json ──test──▶ tips.json (+ dropped.json)
                     every command runs in a clean Docker container; real output is captured;
                     a tip whose commands fail, or whose output lacks `expect`, is dropped
                           │
                        render ──▶ 5-6 carousel slides (1080×1350), X image (1600×900), Short (1080×1920)
                           │
                       publish ──▶ web/public/social/<week>/<n>/  → deployed by Vercel with the site
                           │
                        queue ──▶ Buffer (createPost, customScheduled, ≤10 per channel on Free)
                           │
                        notify ─▶ Telegram + email with a contact sheet; mark ─▶ ideas marked used
```

## Turn it on

| Where | Name | What |
| --- | --- | --- |
| Secret | `CLAUDE_CODE_OAUTH_TOKEN` | run `claude setup-token` on your machine (uses your Pro plan) |
| Secret | `BUFFER_API_KEY` | publish.buffer.com → Settings → API (1 key on Free) |
| Secret | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | @BotFather, then message the bot and read the chat id |
| Secret | `SMTP_USER`, `SMTP_PASS` | Gmail address + an app password |
| Variable | `SOCIAL_LIVE` | `true` to queue for real. Unset = dry run + preview only |

Buffer: connect Instagram (business or creator account), X and YouTube to one organization. The pipeline finds the
channels by service; nothing to configure. Posting times are in `fossnoobs_pipeline/config.py` (`SLOTS_UTC`).

Start with `SOCIAL_LIVE` unset, run **Actions → Weekly tips → Run workflow**, check the preview, then set it to `true`.
Anything queued can be edited or deleted in Buffer before it goes out.

## Run it locally

```bash
pip install -r pipeline/requirements.txt && python -m playwright install chromium
python pipeline/run.py pick
# write out/<week>/tips.draft.json yourself or with `claude -p` (see the workflow)
python pipeline/run.py test                   # needs Docker; --backend local for layout work only
python pipeline/run.py render                 # --only 1,3  --no-short
python pipeline/run.py queue                  # dry run: prints exactly what Buffer would get
```

`--backend local` runs the commands on your own machine, so the output shows *your* ports, interfaces and
processes. `publish` and `queue --live` refuse anything that wasn't tested in Docker.

## Safety rails
- Claude writes one JSON file; the workflow fails if it touches anything else.
- Output on every slide, Short and X image is captured from the container, never written by Claude.
- `validate.py` blocks dangerous commands, `sudo` in steps, brand-voice words ("simply", "ultimate"…), hooks over
  60 characters, X posts over 280, more than 5 hashtags, and a capitalised "Fossnoobs".
- Social links point to the tip's category, or to `/blog` while that category has no posts.
- Media ships with the site on Vercel (`https://fossnoobs.com/social/...`). If Buffer can't fetch it, set the repo
  variable `MEDIA_BASE_URL` to the project's `*.vercel.app` address.

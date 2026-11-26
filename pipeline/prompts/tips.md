# Weekly tips: instructions for Claude

You are writing this week's 7 social tips for **fossnoobs**: tested Linux how-tos for people who know what a
terminal is but not which flags to use (Windows/macOS switchers, students, junior devs, homelab tinkerers).

## Inputs
- `pipeline/out/<week>/brief.json`: the 7 ideas picked for this week (id, format, category, hook, hint, image).
- `brand/BRAND.md`: voice and rules. Read "Positioning and voice" before writing: never "simply", "just", "obviously"; always lowercase fossnoobs.

## Output
Write **one file**: `pipeline/out/<week>/tips.draft.json`, matching the schema below. Write nothing else, run nothing,
and never invent command output: the pipeline runs every command in a clean container afterwards and pastes the
real output in. If your commands don't produce what `expect` says, the tip is dropped.

```jsonc
{
  "week": "<week>",
  "tips": [
    {
      "idea_id": "oc-01",                 // from the brief
      "format": "one-command",            // from the brief
      "category": "command-line",         // from the brief
      "image": "ubuntu:24.04",            // from the brief (container the commands run in)
      "hook": "Find the 10 biggest files in any folder",  // <= 60 chars, slide 1 + Short title card
      "setup": [                          // hidden prep, run as root before the steps (may be empty)
        "apt-get update -qq && apt-get install -y -qq tree >/dev/null",
        "mkdir -p /root/demo && cd /root/demo && fallocate -l 40M video.mp4"
      ],
      "workdir": "/root/demo",            // where the steps run (default /root)
      "steps": [                          // 1-3 commands the viewer types, in order
        { "cmd": "du -ah . | sort -rh | head -n 5", "say": "Biggest first, human-readable sizes" }
      ],
      "expect": ["video.mp4"],            // substrings that MUST appear in the real output
      "old":   { "cmd": "ifconfig", "why": "net-tools is unmaintained and missing on new installs" },  // old-vs-new only
      "error": "E: Unable to locate package",   // fix-it only: exact text the first step prints
      "quiz":  { "question": "What does rm -i do?", "options": ["...", "...", "..."], "answer": 1 },  // quiz only
      "explain": [                        // 2-3 bullets, each <= 90 chars: what the flags mean
        "du -a lists files as well as folders; -h prints sizes like 40M"
      ],
      "bonus": "Add -x to stay on one disk and skip mounted drives.",   // <= 100 chars
      "x_post": "...",                    // <= 240 chars incl. the link placeholder {link}; at most 1 hashtag
      "ig_caption": "...",                // 2-4 short lines + "Save this for later" + <= 5 hashtags
      "yt_title": "...",                  // <= 80 chars, plain, no clickbait, no emoji
      "yt_description": "..."             // 2-3 lines + "Tested on <image>. More: {link}"
    }
  ]
}
```

## Rules
1. **Commands must be real and safe.** No `rm -rf /`, no `curl | sh`, no `sudo` (the container already runs as root;
   when a viewer needs sudo, mention it in `say` or `explain`, e.g. "use sudo on your machine").
2. **Everything runs offline after `setup`.** Steps have no network. Create any sample files the demo needs in `setup`.
3. **Fix-it tips:** step 1 reproduces the error (`"expect_fail": true` on that step), step 2 is the fix. `error` must be
   the exact line the broken step prints.
4. **Old-vs-new tips:** `old.cmd` is shown struck through on the slides, never run. Steps run only the modern command.
5. **Quiz tips:** 3 options, one correct, `answer` is its index; the steps prove the answer.
6. **Voice:** plain, friendly, direct. Say what to type and what you'll see. No "Unlock", "Master", "Ultimate",
   "game-changer", no emoji in hooks or titles, at most 2 emoji in captions. British or American spelling, but consistent
   within a tip.
7. **Accuracy beats cleverness.** If a flag differs between distros, say which. If you're not sure a command behaves the
   same on Fedora, keep the claim to the image you test on.
8. Use `{link}` where the URL to the category page goes; the pipeline fills it in.
9. Output wider than 58 characters wraps on a phone. Pick flags that keep it narrow and short (under 12 lines),
   e.g. `ss -tlnp` rather than `ss -tulpn` when only TCP matters. Keep `steps[].cmd` under 48 characters where possible so it fits a phone screen without wrapping.
10. Wrap commands, flags and paths inside `explain`, `bonus` and quiz options in backticks (`` `-h` ``). The slides
    render them in the mono font. Don't use backticks in `x_post`, `ig_caption` or `yt_*` (they show literally there).

"""Weekly preview to Telegram and email (both optional; each needs its own secrets)."""
import json
import os
import smtplib
import urllib.parse
import urllib.request
from email.message import EmailMessage


def summary_text(week, tips, results, dropped):
    lines = [f"fossnoobs · tips for {week}", ""]
    for i, t in enumerate(tips, 1):
        sts = ", ".join(f'{r["service"]}: {r["status"].split(":")[0]}' for r in results if r["tip"] == i)
        lines.append(f"{i}. [{t['format']}] {t['hook']}  ({sts})")
    if dropped:
        lines += ["", "Dropped (failed testing, not posted):"] + [f"- {d['idea_id']}: {d['reason']}" for d in dropped]
    lines += ["", "Everything is in Buffer: delete any post there before it goes out.", "https://publish.buffer.com"]
    return "\n".join(lines)


def telegram(text, photo_paths=()):
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
    if not token or not chat:
        return "skipped (no TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID)"
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    data = urllib.parse.urlencode({"chat_id": chat, "text": text[:4000], "disable_web_page_preview": "true"}).encode()
    urllib.request.urlopen(url, data=data, timeout=30).read()
    for p in list(photo_paths)[:1]:                 # one contact sheet image
        _telegram_photo(token, chat, p)
    return "sent"


def _telegram_photo(token, chat, path):
    boundary = "fnboundary7c1"
    with open(path, "rb") as f:
        img = f.read()
    body = (f'--{boundary}\r\nContent-Disposition: form-data; name="chat_id"\r\n\r\n{chat}\r\n'
            f'--{boundary}\r\nContent-Disposition: form-data; name="photo"; filename="week.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode() + img + f"\r\n--{boundary}--\r\n".encode()
    req = urllib.request.Request(f"https://api.telegram.org/bot{token}/sendPhoto", data=body,
                                 headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
    urllib.request.urlopen(req, timeout=60).read()


def email(subject, text, attachments=()):
    user, pw = os.environ.get("SMTP_USER"), os.environ.get("SMTP_PASS")
    to = os.environ.get("ALERT_EMAIL_TO", user)
    if not user or not pw:
        return "skipped (no SMTP_USER / SMTP_PASS)"
    msg = EmailMessage()
    msg["Subject"], msg["From"], msg["To"] = subject, user, to
    msg.set_content(text)
    for p in attachments:
        with open(p, "rb") as f:
            msg.add_attachment(f.read(), maintype="image", subtype="jpeg", filename=os.path.basename(p))
    with smtplib.SMTP_SSL(os.environ.get("SMTP_HOST", "smtp.gmail.com"), int(os.environ.get("SMTP_PORT", "465"))) as s:
        s.login(user, pw)
        s.send_message(msg)
    return "sent"

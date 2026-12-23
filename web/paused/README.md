# Paused blog

While this folder has an `index.html`, the deploy workflow (`.github/workflows/deploy.yml`)
still builds the full blog and runs every check, but then publishes only this notice:
the homepage shows it, every other address returns 404 with the same notice, and search
engines are asked not to index anything.

The articles, images and reels in `web/` are untouched.

To bring the blog back: delete this folder and push. The next deploy publishes the full site.
The Telegram bot is paused separately in `bot/wrangler.toml` (see the comment there).

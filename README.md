# Hunain Dada

Minimal personal landing page with a self-hosted font, a three-bay mark, contact links, and a matching share image.

To preview locally, run `python3 -m http.server 8080` in this directory and open http://127.0.0.1:8080/.

Keep the share image text in `scripts/generate-assets.py` aligned with the page. To regenerate artwork, install Playwright, Pillow and Chromium, then run `CHROME=/path/to/chromium python3 scripts/generate-assets.py`. Bump the asset version in the HTML files whenever the CSS or share image changes.

## Publishing

Read AGENTS.md first. Production is a manual Cloudflare Pages Direct Upload. GitHub pushes do not authorize or complete a deployment. The historical preview branch is retired. Use the separate owner-only development project for review.

Once approved, build a new ZIP with `python3 scripts/release.py /tmp/release.zip` and inspect it with `unzip -l /tmp/release.zip`. Only eleven static files plus the worker and routing manifest are included. Never upload a whole checkout. The existing DB binding serves outbound click analytics on /api/e. Keep deployment-specific settings out of source control.

To roll back, select the previous verified safe production deployment in Pages and verify the domain again. Keep the deployment ID and source commit together in private release notes.

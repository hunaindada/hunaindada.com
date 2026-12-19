# Hunain Dada

Minimal personal landing page with a self-hosted font, a three-bay mark, contact links, and a matching share image.

To preview locally, run `python3 -m http.server 8080` in this directory and open http://127.0.0.1:8080/.

Keep the share image text in `scripts/generate-assets.py` aligned with the page. To regenerate artwork, install Playwright, Pillow and Chromium, then run `CHROME=/path/to/chromium python3 scripts/generate-assets.py`. Bump the asset version in the HTML files whenever the CSS or share image changes.

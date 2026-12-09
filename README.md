# hunaindada.com

Personal landing page for Hunain Dada. Plain static HTML and CSS. No framework, and no JavaScript in the page itself.

The site is served from Cloudflare Pages. Production lives at [hunaindada.com](https://hunaindada.com/). Preview deployments use the `preview` branch.

## Structure

- `index.html`: the page. Hero, then four sections (About, Working on, Point of view, Contact).
- `404.html`: not-found page, same system.
- `styles.css`: all styling. Tokens at the top (`--paper`, `--ink`, `--accent`, `--cell`).
- `fonts/inter-tight-latin.woff2`: self-hosted Inter Tight, Latin subset, weights 400 to 700 (about 17 KB). Licensed under the SIL Open Font License.
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: the mark. Also used in the page header.
- `og-image.png`: share image (1200x630), drawn from HTML by `scripts/generate-assets.py`.
- `robots.txt`, `sitemap.xml`: crawler hints.
- `_headers`: cache and security headers for Cloudflare Pages.
- `scripts/generate-assets.py`: regenerates the mark files and `og-image.png`.
- `scripts/logo-options.py`: renders a side-by-side image of the logo options.

## Design system

- Type: Inter Tight for everything, set big and tight for the name. System monospace for small labels.
- One accent, dock-door orange (`--accent`). Used for the name's period, the ruler marker, row hover, section numbers and the contact underline. Text uses the darker `--accent-ink` so contrast stays above 4.5:1.
- Signature detail: the ruler under the name. Major ticks every two grid cells, minor every half cell, like dock bays on a wall. The grid behind the hero uses the same cell size. In browsers with scroll-driven animations an orange marker travels along the ruler as you scroll.
- Motion: the ruler draws in on load, rows tint and their arrow moves on hover or focus, pills invert on hover. All of it sits behind `prefers-reduced-motion: no-preference`.
- Mobile first. One column below 48rem, label-and-content columns from 64rem. Safe-area insets are respected (`viewport-fit=cover`).

## How to edit the copy and links

Open `index.html`.

- Name, statement and role: the `h1` and the `hero-meta` block.
- About paragraph: the paragraph marked `BIO`. The link pills are the list marked `LINKS`.
- Working on: the three `row` items. A `TODO(Hunain)` comment marks the line that still needs a description of each game.
- Point of view: the three lines in the `pov` list. They are drafted opinions (marked `TODO(Hunain)`), so edit them freely.
- Contact: the `mail` link.

Do not use em dashes in the copy. If the name or statement changes, also update the meta tags in the `<head>`, then regenerate `og-image.png` (set the text in `OG_NAME`, `OG_STATEMENT` and `OG_ROLE` in `scripts/generate-assets.py`).

## Logo

Three marks live in `scripts/generate-assets.py`:

- `bays` (default): four dock bays, one door open.
- `span`: an H made from two walls and a dimension line.
- `dock`: a dock wall in elevation with slatted doors.

Swap the mark everywhere (favicon, touch icon, header logo, share image):

```
python3 scripts/generate-assets.py --mark span
```

`python3 scripts/logo-options.py` renders them side by side. The generator needs Playwright with Chromium and Pillow.

## Cache busting

`styles.css` and `og-image.png` are cached for a week, and the font for 30 days. When the CSS or the share image changes, bump the `?v=` date on the stylesheet link in `index.html` and `404.html`, and on the `og:image` and `twitter:image` URLs.

## Email

`hello@hunaindada.com` is a mailto link on the page. Mail to that address is forwarded through Cloudflare Email Routing to Hunain's Gmail inbox.

## Local preview

Serve the folder from its root (paths are absolute, such as `/styles.css`):

```
python3 -m http.server 8080 --directory .
```

Then open http://127.0.0.1:8080/

## Deploy

The Cloudflare Pages project is `hunaindada`.

**Preview.** Deploy the `preview` branch. Confirm the `*.pages.dev` URL before promoting anything.

**Production.** Production is the `main` branch on Pages, with `hunaindada.com` as the apex and `www.hunaindada.com` redirecting to it. Do not attach DNS or promote a build to production unless that change has been approved.

`_headers` is picked up automatically by Pages. After a deploy, confirm the homepage, unknown paths, `og-image.png`, and the canonical / Open Graph URLs resolve over HTTPS.

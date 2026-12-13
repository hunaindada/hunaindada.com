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
- Motion: the ruler draws in on load, rows tint and their arrow moves on hover or focus. All of it sits behind `prefers-reduced-motion: no-preference`.
- Mobile first. One column below 48rem, label-and-content columns from 64rem. The page widens on large screens (1440px from 90rem, 1600px from 110rem). Safe-area insets are respected (`viewport-fit=cover`).
- Faint vertical bay lines run down the page, and the footer repeats a quieter ruler, so the dock-bay idea carries past the hero.
- Point of view uses numbered 01/02/03 markers instead of dashes.

## Optional slots

`index.html` has two commented-out blocks: a portrait in the hero (`PORTRAIT`) and a `TRACK RECORD` section between Working on and Point of view. Uncomment one and fill it in. While they stay commented out, nothing shows and no gap is left. Use only confirmed facts.

## How to edit the copy and links

Open `index.html`.

- Name, statement and role: the `h1` and the `hero-meta` block.
- About paragraph: the paragraph marked `BIO`. The link pills were removed because they repeated the Working on rows. LinkedIn is in the footer.
- Working on: the three `row` items. A `TODO(Hunain)` comment marks the line that still needs a description of each game.
- Point of view: the three lines in the `pov` list. They are drafted opinions (marked `TODO(Hunain)`), so edit them freely.
- Contact: the `mail` link.

Do not use em dashes in the copy. If the name or statement changes, also update the meta tags in the `<head>`, then regenerate `og-image.png` (set the text in `OG_NAME`, `OG_STATEMENT` and `OG_ROLE` in `scripts/generate-assets.py`).

## Logo

Three marks live in `scripts/generate-assets.py`:

- `bays` (default): three wide dock bays in a light wall, the middle door open in bright orange. Reworked so the open door reads at 16px.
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

## Analytics

Two things, both free of cookies and personal data. No consent banner is needed.

- **Cloudflare Web Analytics** is a deferred script at the end of `index.html` (site token `23b48a6c06b943f2a88835d54ff718c3`, hostname `hunaindada.com`). It is read in the Cloudflare dashboard under Web Analytics. The site was created with auto-install off, so nothing is injected anywhere else. The `_headers` CSP allows `static.cloudflareinsights.com` and `cloudflareinsights.com` for it.
- **Outbound link clicks** are logged by a small inline script in `index.html` and the function in `functions/api/e.js`. A click or middle-click on an `http(s)` link to another host sends one `navigator.sendBeacon` to `/api/e` and never delays navigation. Stored per click: the page path, the destination host plus path (no query string or fragment), a UTC timestamp and the two-letter country Cloudflare reports. Not stored: IP, user agent, cookies, IDs, `mailto:` links. The function drops requests without a same-site `Origin` or `Referer`, and requests whose user agent looks like a bot, crawler, headless browser or script.

### Reading the click data

Clicks live in the D1 table `outbound_clicks` (schema in `migrations/0001_outbound_clicks.sql`). Preview data goes to `hunaindada-analytics-preview`, and production data will go to `hunaindada-analytics`. Query from the dashboard (Storage and databases, D1, Console), the Cloudflare connector, or:

```
npx wrangler d1 execute hunaindada-analytics --remote --command "<SQL>"
```

Clicks by destination, last 30 days:

```sql
SELECT dest, COUNT(*) AS clicks, MAX(datetime(ts / 1000, 'unixepoch')) AS last_click_utc
FROM outbound_clicks
WHERE ts > (strftime('%s', 'now') - 30 * 86400) * 1000
GROUP BY dest
ORDER BY clicks DESC;
```

Clicks per day by country: `SELECT date(ts / 1000, 'unixepoch') AS day, country, COUNT(*) FROM outbound_clicks GROUP BY day, country ORDER BY day DESC;`

### Deploying the function

`functions/api/e.js` is a standard Pages Function, so a Git-connected build or `wrangler pages deploy .` picks it up. Direct uploads through the API do not compile `functions/`, so build the single-file worker first and upload it as `_worker.js` together with `_routes.json` (`{"version":1,"include":["/api/*"],"exclude":[]}`, which keeps static files off the worker):

```
scripts/build-worker.sh /tmp/hunaindada-worker/_worker.js
```

The D1 binding is named `DB`. It is set per environment on the Pages project (Settings, Bindings), or with the API under `deployment_configs.preview.d1_databases` and `deployment_configs.production.d1_databases`.

### Go-live checklist (production, not done yet)

1. Apply the schema: `npx wrangler d1 execute hunaindada-analytics --remote --file migrations/0001_outbound_clicks.sql` (the function also creates the table on first write if it is missing).
2. Bind `hunaindada-analytics` as `DB` on the production environment of the `hunaindada` Pages project.
3. Merge `preview` to `main` and deploy with `_worker.js` and `_routes.json` included, after approval.
4. Web Analytics only matches the hostname it was created for (`hunaindada.com`), so check the dashboard after launch.

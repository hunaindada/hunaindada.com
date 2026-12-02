# hunaindada.com

Personal landing page for Hunain Dada. Plain static HTML and CSS. No framework, no build step.

GitHub is connected. Cloudflare deploy and DNS still wait for approval.

## Structure

- `index.html`: home page (bio and links live here)
- `404.html`: simple not-found page
- `styles.css`: typography, layout, light and dark theme
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: HD monogram icons
- `og-image.png`: Open Graph image (1200x630)
- `robots.txt`, `sitemap.xml`: crawler hints
- `_headers`: cache and security headers for Cloudflare Pages
- `scripts/generate-assets.py`: regenerates the favicon set and `og-image.png`

## How to edit the bio and links

Open `index.html`. The bio is the paragraph marked `BIO` inside `<main>`. The links are the list marked `LINKS` inside `<nav>`.

Do not use em dashes in the copy.

If the title line or name changes, also update the meta tags in the `<head>` of `index.html`, then regenerate `og-image.png`:

```
python3 scripts/generate-assets.py
```


## StructuralVac references

Every mention of @StructuralVac, structuralvacancy.com, X, or Price the Deal in `index.html` is wrapped in `STRUCTURALVAC-START` / `STRUCTURALVAC-END` comments so those passages can be removed in one pass. Matching `STRUCTURALVAC-FALLBACK` comments hold the substitute copy (uncomment them if you delete a start/end block). The `og-image.png` does not mention any of those names.

The `no-structuralvac` branch is a fully clean version of the site with those references already removed.

## Local preview

Serve the folder from its root (paths are absolute, such as `/styles.css`):

```
python3 -m http.server 8080 --directory .
```

Then open http://127.0.0.1:8080/

## Deploy (after approval)

Nothing is live yet. When approved, the site can ship as static assets on Cloudflare Pages or as a Worker with static assets.

**Cloudflare Pages.** Upload this folder, or connect the git remote later and set the output directory to `/` (no build command). `_headers` is picked up automatically by Pages.

**Workers static assets.** Point Wrangler at this directory, for example:

```
npx wrangler deploy --assets .
```

Or add a small `wrangler.toml` with `name = "hunaindada"`, `compatibility_date` set, and `[assets] directory = "."`. Attach the `hunaindada.com` zone only after DNS is approved.

After deploy, confirm https://hunaindada.com/ serves `index.html`, unknown paths serve `404.html`, and the canonical, Open Graph, and sitemap URLs resolve over HTTPS.

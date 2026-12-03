# hunaindada.com

Personal landing page for Hunain Dada. Plain static HTML and CSS. No framework, and no JavaScript in the page itself.

The site is served from Cloudflare Pages. Production lives at [hunaindada.com](https://hunaindada.com/). Preview deployments use the `preview` branch.

## Structure

- `index.html`: home page (bio, links, work cards, and posts live here)
- `404.html`: simple not-found page
- `styles.css`: typography, layout, grid motif, light and dark theme
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: HD monogram icons
- `og-image.png`: Open Graph image (1200x630)
- `robots.txt`, `sitemap.xml`: crawler hints
- `_headers`: cache and security headers for Cloudflare Pages
- `data/structuralvac-posts.json`: source for the "Latest from @StructuralVac" section
- `scripts/update-posts.py`: regenerates the posts section from that JSON file
- `scripts/generate-assets.py`: regenerates the favicon set and `og-image.png`

## How to edit the bio and links

Open `index.html`. The title line is the `lede` paragraph under the name, with the role on the `lede-role` line below it. The bio is the paragraph marked `BIO` inside `<main>`. The links are the list marked `LINKS` inside `<nav>`.

The "What I'm working on" cards are in the section with that heading. Keep the claims modest, and do not use em dashes in the copy. Exchange links to https://exchangeindustrial.com/ (in the bio and on its card). The contact line under the link row is the mailto for hello@hunaindada.com. The link row uses pill buttons with inline SVG icons.

If the title line or name changes, also update the meta tags in the `<head>` of `index.html`, then regenerate `og-image.png`:

```
python3 scripts/generate-assets.py
```

The role line under the title (`OG_ROLE` in the script) is drawn on `og-image.png` too.

## Cache busting

`styles.css` and `og-image.png` are cached for a week. When either changes, bump the `?v=` date on the stylesheet link in `index.html` and `404.html`, and on the `og:image` and `twitter:image` URLs, so returning visitors and link previews pick up the new version.

## StructuralVac references

Mentions of @StructuralVac, structuralvacancy.com, X, or Price the Deal in the original bio, links, and meta of `index.html` are wrapped in `STRUCTURALVAC-START` / `STRUCTURALVAC-END` comments. Matching `STRUCTURALVAC-FALLBACK` comments hold the substitute copy. The work cards and posts section also mention those names; remove those sections if you drop the marked blocks. The `og-image.png` does not mention any of those names.

The `no-structuralvac` branch is a fully clean earlier version of the site.

## Refreshing the posts section

The posts are static HTML, built from `data/structuralvac-posts.json`. They are not fetched in the browser.

1. Update the JSON with recent original posts (no replies or reposts). Replace any `t.co` URLs with their expanded destinations, and drop `t.co` links that only point at media on the post.
2. Run:

```
python3 scripts/update-posts.py
```

The script rewrites the block between `<!-- POSTS:START -->` and `<!-- POSTS:END -->` in `index.html`. Dates are shown in America/Chicago. Each "View on X" link includes a visually hidden date and time so the accessible names are unique.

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

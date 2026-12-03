# hunaindada.com

Personal landing page for Hunain Dada. Plain static HTML and CSS. No framework, and no JavaScript in the page itself.

The site is served from Cloudflare Pages. Production lives at [hunaindada.com](https://hunaindada.com/). Preview deployments use the `preview` branch.

## Structure

- `index.html`: home page (bio, links, contact, work cards and footer live here)
- `404.html`: simple not-found page
- `styles.css`: typography, layout, grid motif, light and dark theme
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: HD monogram icons
- `og-image.png`: Open Graph image (1200x630)
- `robots.txt`, `sitemap.xml`: crawler hints
- `_headers`: cache and security headers for Cloudflare Pages
- `scripts/generate-assets.py`: regenerates the favicon set and `og-image.png`

## How to edit the bio and links

Open `index.html`. The title line is the `lede` paragraph under the name, with the role on the `lede-role` line below it. The bio is the paragraph marked `BIO` inside `<main>`. The links are the list marked `LINKS` inside `<nav>`.

The "What I'm working on" cards are in the section with that heading. Keep the claims modest, and do not use em dashes in the copy. Exchange links to https://exchangeindustrial.com/ (in the bio and on its card). The contact line under the link row is a pill button that opens a mail to hello@hunaindada.com. The link row and the contact button share the same pill style with inline SVG icons.

If the title line or name changes, also update the meta tags in the `<head>` of `index.html`, then regenerate `og-image.png`:

```
python3 scripts/generate-assets.py
```

The role line under the title (`OG_ROLE` in the script) is drawn on `og-image.png` too.

## Cache busting

`styles.css` and `og-image.png` are cached for a week. When either changes, bump the `?v=` date on the stylesheet link in `index.html` and `404.html`, and on the `og:image` and `twitter:image` URLs, so returning visitors and link previews pick up the new version.

## StructuralVac references

Mentions of @StructuralVac, structuralvacancy.com, X, or Price the Deal in the original bio, links, and meta of `index.html` are wrapped in `STRUCTURALVAC-START` / `STRUCTURALVAC-END` comments. Matching `STRUCTURALVAC-FALLBACK` comments hold the substitute copy. The work cards also mention those names; remove those cards if you drop the marked blocks. The `og-image.png` does not mention any of those names.

The `no-structuralvac` branch is a fully clean earlier version of the site.

## Posts section (removed)

The "Latest from @StructuralVac" section was removed in December 2026, along with `scripts/update-posts.py` and `data/structuralvac-posts.json`. Both are in the git history if the section comes back.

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

# Notes for whoever edits next

## Dec 4, 2026: main updated by Claude

Hunain approved pushing branch `claude/project-thread-80rek3` straight to main, without a preview. Pull main before your next change so nothing gets overwritten.

What changed:

- Exchange now links to https://exchangeindustrial.com/ in the bio and on its card (was urban-genesis.com).
- "Senior Managing Director" added as a second line under the title, and as `jobTitle` in the JSON-LD.
- "Get in touch" email is now a pill button with a mail icon, matching the link row.
- The "Latest from @StructuralVac" posts section was removed, with its CSS, `scripts/update-posts.py` and `data/structuralvac-posts.json` (all in git history).
- Share preview: `og-image.png` now shows the Senior Managing Director line, and the image alt text mentions it. `OG_ROLE` in `scripts/generate-assets.py` draws it.
- Caching: `_headers` detaches the site-wide no-cache rule so the one-week asset cache applies. The stylesheet and share image URLs carry a `?v=` tag; bump it when either file changes (see README).
- 404 page: removed the canonical that pointed at /404.
- Small footer added at the end of the page.

Copy rule: no em dashes.

## Dec 8, 2026: redesign on the `preview` branch

Hunain asked for a bolder, more distinctive site and a new logo. Built on `preview` only. Nothing here is on production or `main` until he approves it.

- Full redesign. See "Design system" in the README. New type (self-hosted Inter Tight), one orange accent, a ruler as the signature detail, hairline rows instead of cards.
- Copy rewritten. Locked facts are unchanged. The three "Point of view" lines are drafted opinions for Hunain to edit or replace. The games row has no per-game description yet because only the two names are confirmed.
- The "Latest from @StructuralVac" section stays removed.
- New mark ("bays", with "span" and "dock" as swaps) replaces the HD monogram. `og-image.png`, the favicons and the header logo all come from `scripts/generate-assets.py`.
- `_headers` now allows `font-src 'self'` and caches `/fonts/*` for 30 days.

Copy rules still apply: no em dashes, no location mentions.

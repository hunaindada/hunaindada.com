# Piper & Muse on hunaindada.com

This is the noindex evaluation copy. Forms validate locally and cannot deliver inquiries. The original Piper & Muse domain is independent.

## Deployment

Serve the root on Cloudflare Pages. Run `node expand.mjs` to extract 4,042 WebP images for static hosting. This is also the install step. If Pages skips installation, the included Pages function can serve the same image bytes from the local photo bundles. No database, external image server or account key is required. Each index entry records the bundle number, byte offset and length.

## Restore

The previous site is preserved on `backup/pre-piper-muse-2026-12-12`, commit `a4f91426f116c33fd405f2106412527b3daf4d47`. Revert the mirror release commit to restore the prior tree, then redeploy the production branch. Leave any newer unrelated edits intact.

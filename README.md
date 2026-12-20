# Hunain Dada

The public contact page contains only the name and email. No client scripts are required.

Render the current page at 1200 × 630 with the local font loaded to update og-image.png. The older asset generator is for the previous portfolio. Do not regenerate its share image for this release.

## Publishing

Read AGENTS.md first. Production is a manual Cloudflare Pages Direct Upload. GitHub pushes do not authorize or complete a deployment. The historical preview branch is retired. Use the separate owner-only development project for review.

Once approved, build a new ZIP with `python3 scripts/release.py /tmp/release.zip` and inspect it with `unzip -l /tmp/release.zip`. Only eleven static files plus the worker and routing manifest are included. Never upload a whole checkout. The existing DB binding serves outbound click analytics on /api/e. Keep deployment-specific settings out of source control.

To roll back, select the previous verified safe production deployment in Pages and verify the domain again. Keep the deployment ID and source commit together in private release notes.

# Personal website operating rules

Hunain controls publication. Treat all experiments, demos, drafts and prior portfolios as private. An approved release is limited to the specific version and destination Hunain authorized. A prior release, a request to build, and a request to share privately confer no future production authority.

## Develop privately
- Keep this public-facing repository production-only, including every branch, PR, issue, artifact and commit. Never use a branch here for experimental work. Existing branch names are historical, not a workflow.
- Use a separate authenticated, owner-only project and private source repository. No production domains, bindings, analytics, credentials, or automatic promotion. Never embed access tokens, review links or identities in public files.
- Before sharing, copy only the requested demo to a separate private project. Grant a named, confirmed recipient viewer access only with explicit approval. Check signed-out denial on the page and an asset, authenticated access and the viewer list. Revoke that viewer when requested and verify the list again. Never share the development workspace. Unlisted URLs and crawler rules are not access controls.

## Release only with approval
1. Review the exact candidate privately on phone and desktop. Verify all public claims, project links, email, metadata, share image, error page and assets. Capture the release scope and approval in private records.
2. Confirm the current Git commit and Cloudflare production deployment. Preserve both rollback points privately. Stop on concurrent changes. Do not rewrite history or delete past deployments without separate approval.
3. Copy only the approved public files to main. Run the release builder in a clean checkout. Inspect its allowlist and upload only its output to the intended Cloudflare Pages project. Never upload the repository root. Never connect experimental branches to Pages.
4. Verify the live domain, www redirect, social card, missing path, headers and known preview and historical URLs while signed out. Check the served content against the release. A commit is not proof of deployment. If the release fails, restore the last approved safe deployment, recheck and report the discrepancy.
5. Record the release commit, deployment ID and test results privately. Keep guest grants and private source separate. Treat unexpected access as a blocker.

Do not change DNS, mail routing, other projects or visibility to work around deployment issues. Report anything that cannot be verified.

# TrendKart security setup

TrendKart is intentionally a public static storefront. It has no public admin panel, no customer login, no database, and no browser-side secret. This keeps the attack surface small, but no public website can promise that nobody will ever find a bug.

## Controls already in the code

Product data is bundled as public content. Affiliate links are used only in explicit Flipkart buttons. External links open with `target="_blank"` and `rel="noopener noreferrer"`. The catalog has no endpoint that accepts a product from an anonymous visitor. The public UI contains no EarnKaro token, WhatsApp provider token, GitHub token, or private credential.

The Hermes workflow rejects unsafe URL schemes, unknown redirects, missing fields, duplicates, misleading stock claims, and unchecked products. A product must be reviewed before it is marked published.

## GitHub protection before going live

Keep the repository private while affiliate URLs and operating instructions are being prepared. If free GitHub Pages requires a public repository for the chosen account, make only the storefront repository public after confirming that it contains no secret. Store branch-protection rules on the default branch:

- Require pull requests for changes to product data.
- Require one approval before merge.
- Require the build and typecheck checks to pass.
- Disable force-push and branch deletion on the default branch.
- Give write access only to the owner and the Hermes publishing identity.
- Revoke old personal access tokens and never paste tokens into product CSV files.

## Product content protection

Hermes may create a review branch or pull request. It must not write directly to the protected default branch. Product images and descriptions must be licensed or permitted for reuse. Flipkart prices, ratings, and availability should be treated as time-sensitive and displayed with a checkout verification note.

## Incident response

If a bad product appears, set `published: false`, remove the unsafe link, rebuild, and merge the corrective change. If a credential is exposed, revoke it immediately, rotate the replacement in the secret store, and search the repository history for the old value. Never hide an incident by silently changing a link without recording the corrective commit.

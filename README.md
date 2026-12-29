# GlobalMall deployment

The source stays in this repository. The Cloudflare Workers deployment serves only the allowlisted storefront HTML pages, using the existing Supabase project.

## One-time Cloudflare setup
1. Sign in to Cloudflare. In Workers & Pages, choose a Worker connected to GitHub.
2. Allow the Cloudflare GitHub App access to **GlobalMall only**.
3. Select this repository, production branch `main`, Worker name `globalmall`, root directory `/` (repository root), leave the build command blank, and use the default deploy command `npx wrangler deploy`. Wrangler runs the build script configured in `wrangler.jsonc`.
4. Use the Free plan. Deploy and copy the assigned HTTPS URL. The existing Pages demo is not a production store.

## Before real customers
- Supabase Authentication URL Configuration: set Site URL to the verified production HTTPS origin, and add its exact `/account.html` redirect URL (no wildcard).
- Configure production SMTP and verify confirmation and password reset with an authorized test account.
- Verify homepage, mobile layout, account signup/login, and seller registration. Replace sample product and checkout/contact data before going live.
- Do not use the GitHub Pages demo for real customer credentials or transactions.
- A purchased domain can be connected later. Update the Supabase Site URL and redirect allowlist after the HTTPS domain is live.

## Local preparation
`node scripts/build-cloudflare.mjs` creates `dist/` with the storefront only. When adding real product assets, update the allowlist as needed.

# Cloudflare Pages deployment — MOHAMMED QASIM

## Current architecture
- Static bilingual HTML/CSS/JavaScript site.
- Repository: https://github.com/Me16rg2/Me16rg2.github.io
- Production branch: `main`
- Entry point: root `index.html`
- No framework, package installation, backend, or environment variables required.
- Security response policy: root `_headers` file.

## Create the Pages project
1. Sign in at https://dash.cloudflare.com/
2. Open Workers & Pages → Create application → Pages → Connect to Git.
3. Authorize GitHub and select `Me16rg2/Me16rg2.github.io`.
4. Set:
   - Project name: `mohammed-qasim-portfolio` (if available)
   - Production branch: `main`
   - Framework preset: None
   - Build command: `exit 0`
   - Build output directory: `.`
   - Root directory: repository root (default)
   - Environment variables: none
5. Save and deploy.

## Acceptance tests before cutover
- Homepage returns HTTP 200 over HTTPS.
- `/cv.html` loads inside the CV iframe.
- `/style.css`, `/script.js`, `/profile.jpg`, and `/404.css` load.
- Project detail dialogs work in Arabic and English.
- `/security.txt` and `/.well-known/security.txt` return the expected contact information.
- A nonexistent path returns the custom 404 page.
- Verify actual response headers with `curl -I https://<project>.pages.dev/` and check CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, and X-Content-Type-Options.

## Safe migration rules
- Keep GitHub Pages active until all acceptance tests pass.
- Do not modify DNS for `github.io`; it is GitHub's hosting domain, not a domain owned by the site owner.
- A `pages.dev` deployment works without a custom domain.
- For a domain owned by the site owner, first add it in the Pages project's Custom domains page and then follow the DNS records Cloudflare supplies.
- Update canonical metadata and sitemap only after the final public hostname is confirmed.

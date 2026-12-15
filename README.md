# MOHAMMED QASIM — Luxury Portfolio

A bilingual Arabic/English personal portfolio with a black-and-gold luxury visual identity.

## Personal photo
Add your own portrait photo to this folder and name it exactly `profile.jpg`.
The page will automatically show it in the hero section. Until then, it displays the MQ initials.

## Before publishing
1. In `index.html`, replace `YOUR_EMAIL@example.com` with your email address.
2. The GitHub profile link is already set to `https://github.com/Me16rg2`.
3. Edit the sample project cards with your actual work and project links.

## Publish using GitHub Pages
1. Create a GitHub repository named `Me16rg2.github.io`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open Settings → Pages.
4. Select Deploy from a branch, choose `main` and `/ (root)`, then Save.
5. Your site will be available at `https://me16rg2.github.io` after deployment finishes.

Google Fonts requires an internet connection. The website itself is static and requires no database or backend.


## Deploy to Cloudflare Pages (parallel migration)

The repository is prepared for Cloudflare Pages. Keep GitHub Pages enabled until the Cloudflare deployment has been tested.

1. Sign in to the Cloudflare dashboard: https://dash.cloudflare.com/
2. Open **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Authorize Cloudflare to access GitHub, then select `Me16rg2/Me16rg2.github.io`.
4. Use these build settings:
   - Project name: `mohammed-qasim-portfolio` (if available; otherwise choose another unique slug).
   - Production branch: `main`.
   - Framework preset: **None**.
   - Build command: `exit 0`.
   - Build output directory: `.` (the repository root; `index.html` is at the root).
   - Root directory: leave the default repository root.
   - No environment variables are required.
5. Select **Save and Deploy**. Cloudflare should publish a `*.pages.dev` preview/production address.
6. Test the new Pages address before changing or disabling GitHub Pages. Confirm the homepage, CV iframe, project dialogs, images, language switch, and 404 page.
7. Inspect response headers on the Cloudflare URL. The root `_headers` file is already present and contains the site's security policy and cache rules.

### Important migration safeguards

- This creates a parallel Cloudflare deployment; it does not delete or disable the existing GitHub Pages site.
- Do not change DNS or turn off GitHub Pages until the Cloudflare deployment is confirmed working.
- A `pages.dev` address does not require buying a domain or changing DNS.
- To use a custom domain later, add it under **Workers & Pages → your Pages project → Custom domains** and follow Cloudflare's DNS instructions. Do not point a domain at Pages by creating an unassociated CNAME alone.
- The current canonical URL and sitemap still reference `https://me16rg2.github.io/`. Change them only after deciding on and verifying a domain that you own.

# Search Console and Ahrefs follow-up — December 4, 2026

Search Console (December 3) reported *Alternative page with proper canonical tag*, *Duplicate without user-selected canonical* and *Page with redirect* for pubbyparade.com. The Ahrefs crawl (December 1, health 87) flagged 34 oversized images, missing Open Graph and X tags on two pages, and incomplete Organization schema.

- `privacy.html` and `support.html` linked to `index.html`, a crawlable duplicate of `/`. They now link to `/` and have Open Graph and X card tags.
- Every page used the 1.6 MB app icon as a 38–56 px header logo and favicon. They now use `assets/game/app-icon-192.png` (78 KB).
- Pages show WebP copies of 35 heavy screenshots, world backgrounds and sprite sheets (40.3 MB to 4.9 MB at the same dimensions). Originals remain for `og:image`, full-size links, the lightbox and game scripts.
- The home graph gained an Organization node (brand, logo, support contact) as the WebSite publisher, and the app's free-download offer.
- All meta descriptions are already 120+ characters; the Ahrefs short-description warning reflects an older crawl.

Ahrefs also reported *Canonical from HTTP to HTTPS* (54) and *HTTP page has internal links to HTTPS*. That means plain-HTTP URLs answered with pages instead of redirecting, which points to **Enforce HTTPS** being off.

Benign by design (no change needed): `http://` → `https://` and `www.` → apex redirects, directory URLs without a trailing slash, the extensionless alias GitHub Pages serves for `*.html` files, and query-string variants that carry a canonical.

Manual follow-up for the owner: confirm **Enforce HTTPS** is on in the repository's Pages settings, publish through the existing manual workflow, then use **Validate fix** on each reason in the Search Console page-indexing report. No traffic or ranking change is guaranteed.

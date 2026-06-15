# Memorable Passphrase Generator

A free, fully client-side web utility that generates strong, easy-to-remember passphrases (e.g. `Maple-River-Quiet-Stone-42`) using the browser's cryptographically secure Web Crypto API. Nothing is sent over the network, logged, or stored.

**Live site:** https://harveyai26032026-ai.github.io/memorable-passphrase-generator/

## Features
- Adjustable word count (3–8)
- Choice of separator, capitalisation, optional appended number
- Live entropy estimate
- One-click copy
- Works offline, no dependencies, single static page

## Files
- `index.html` — page markup, SEO meta, Open Graph, FAQ + WebApplication schema
- `style.css` — styling (dark theme, responsive)
- `app.js` — passphrase logic (Web Crypto)
- `sitemap.xml`, `robots.txt` — search-engine discovery

## Monetisation
The page contains an `<!-- ADSENSE_PLACEHOLDER -->` comment in `index.html`. To monetise, replace that comment with your Google AdSense auto-ads snippet and commit the change.

## Hosting
Deployed for free via GitHub Pages (`main` branch, root). Any static host (Netlify, Vercel, Cloudflare Pages) also works with zero changes.

---
*Generated as the first proof-of-concept site for the utility-site portfolio business plan.*

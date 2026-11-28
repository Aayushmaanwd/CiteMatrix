# CiteMatrix — AI Search Visibility & GEO

A polished, responsive project website for **CiteMatrix** (Team Stacklords, Bennett University, CSET489).

## Run locally
1. Open the `CiteMatrix` folder in a local HTTP server (for example: `python -m http.server 8123 -d CiteMatrix`) or deploy directly to Cloudflare Pages, Netlify, Vercel, or GitHub Pages.
2. No `npm install`, API key, backend, or build step is required.

## Pages
- `/` (`index.html`): Homepage — AI Search Visibility positioning, platform pillars, 4-step method, field-note preview, and local prompt-observation workspace.
- `/about/` (`about/index.html`): About Us — project mission, Stacklords team at Bennett University, and methodology pillars.
- `/generative-engine-optimization/` (`generative-engine-optimization/index.html`): In-depth GEO guide article with breadcrumbs, `Article` JSON-LD schema, internal links, and editorial outbound links (`https://seonalabs.com` and Google Search Central AI Features documentation).
- `/sitemap.xml` & `/robots.txt`: Crawler discovery and XML sitemap for `https://citematrix.live`.

## Before deploying live
1. Google Analytics 4 (`G-VH6KL35L7D`) is installed via `gtag.js` in `index.html`, `about/index.html`, and `generative-engine-optimization/index.html`, with custom events `observation_added` (form submit) and `guide_outbound_click` (article outbound links).
2. Deploy the `CiteMatrix/` directory over HTTPS to `https://citematrix.live`.
3. Verify `https://citematrix.live` in Google Search Console and submit `https://citematrix.live/sitemap.xml`.
4. Run Google Rich Results Test, PageSpeed Insights (mobile), GTmetrix, and your SEO audit tool against the live HTTPS URLs.

## Important accuracy notes
- The measurement workspace (`script.js`) stores observations locally in browser `localStorage`. It does not connect to ChatGPT, Gemini, Perplexity, Google Search Console, or GA4.
- Metrics remain blank until you enter actual observations; no fabricated CiteMatrix results are displayed.
- Search Console, GA4, PageSpeed, GTmetrix, crawl, and UpdraftPlus backup evidence must come from the team's actual live accounts and tools.

## Project structure
```text
CiteMatrix/
├── index.html
├── about/
│   └── index.html
├── generative-engine-optimization/
│   └── index.html
├── styles.css
├── script.js
├── sitemap.xml
├── robots.txt
└── README.md
```

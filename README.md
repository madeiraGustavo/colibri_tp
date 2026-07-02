# Colibri Landing Page — Gustavo Madeira

Premium landing page for Colibri, a traffic management and landing page specialist service by Gustavo Madeira.
Targets ≥ 95 in all four Google Lighthouse categories (Performance, Accessibility, Best Practices, SEO) on mobile.

## Stack

- **HTML5** — single `index.html` document, all sections inline
- **CSS3** — consolidated `style.css`, mobile-first, CSS custom properties for all design tokens
- **Vanilla JavaScript** — `script.js`, no frameworks, no bundlers
- No external JS runtime dependencies — only Google Fonts (CSS only)

## Project Structure

```
gustavo-madeira-landing/
├── index.html          # Single-page document; all sections inline
├── style.css           # Consolidated stylesheet (no duplicate blocks)
├── script.js           # Vanilla JS behavioral modules
├── robots.txt          # Allow all crawlers; Sitemap directive
├── sitemap.xml         # Canonical URL + lastmod ISO 8601
├── .lighthouserc.json  # Lighthouse CI configuration (≥ 95 in all categories)
├── README.md           # This file
└── assets/
    ├── images/         # Raster images (WebP + JPG/PNG fallbacks)
    ├── icons/          # SVG icons
    └── logos/          # logo.svg, logo-icon.svg
```

## Running Tests

Tests use [Vitest](https://vitest.dev/) with [parse5](https://github.com/inikulin/parse5) for HTML parsing
and [fast-check](https://github.com/dubzzz/fast-check) for property-based testing.

```bash
# Install dependencies
npm install

# Run all tests (single pass, no watch mode)
npm test
```

All test files live in the `tests/` directory:

| File | What it tests |
|------|---------------|
| `css-structure.test.js` | Zero duplicate top-level selectors; zero orphaned declarations |
| `css-color-variables.test.js` | All color values outside `:root` use CSS variables |
| `head-meta.test.js` | robots.txt, sitemap.xml, `<html lang>`, `<title>` length, `<meta description>` length, favicon |
| `seo-meta.test.js` | Canonical link, Open Graph tags, Twitter Card tags, JSON-LD, no `http://` resources |
| `seo-jsonld.test.js` | JSON-LD required fields for ProfessionalService/LocalBusiness |
| `logo-alt.test.js` | Logo `<img>` elements have descriptive, non-filename alt text |
| `https-resources.test.js` | All URLs in HTML and CSS use HTTPS or relative paths |

## Running Lighthouse CI Locally

Requires Node.js ≥ 18 and a browser installed.

```bash
# Run Lighthouse CI against the local static files
npx lhci autorun
```

The `.lighthouserc.json` configuration:
- Serves the project root as a static directory
- Uses mobile emulation (375×667, 4× CPU throttle, Slow 4G network)
- Asserts minimum score of **0.95** in Performance, Accessibility, Best Practices, and SEO

## Deploying to GitHub Pages

This site deploys directly from the repository root — no build step required.

1. Push your changes to the `main` branch.
2. In the GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Source: Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`.
5. Click **Save**. GitHub Pages will publish the site at `https://<username>.github.io/<repo>/`.

To use a custom domain (e.g., `gustavomadeira.com.br`):
- Add a `CNAME` file to the repo root containing your domain name.
- Configure your DNS provider to point the domain to GitHub Pages.

## Design Tokens

All colors, shadows, radii, and fonts are defined as CSS custom properties in `:root` inside `style.css`:

| Token | Value |
|-------|-------|
| `--bg` | `#111111` |
| `--gold` | `#f4b400` |
| `--text` | `#ffffff` |
| `--text-muted` | `#d9d9d9` |
| `--bg-card` | `#1a1a1a` |
| `--bg-elevated` | `#2b2b2b` |
| `--shadow-gold` | `0 8px 32px rgba(244, 180, 0, 0.2)` |

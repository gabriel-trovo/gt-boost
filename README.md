# GT Boost

Marketing site for GT Boost, my web development and SEO practice. One page, hand-written HTML, CSS and JavaScript, no framework, no build step and no third-party scripts.

**Preview:** https://gabriel-trovo.github.io/gt-boost/ (served with `noindex`; the production domain is not live yet)

![GT Boost homepage hero: a website exploded into 3D layers behind the headline](docs/screenshots/hero.webp)

## What is in it

- **A hero that assembles itself.** The 3D layers of a website snap together as you scroll. It is CSS 3D transforms driven by scroll position, not a WebGL library, so it adds no weight and does not touch LCP or CLS.
- **A site configurator with live preview.** Visitors pick a site type, segment, page count and extras, watch a preview update, and send the brief over WhatsApp. Nothing is stored.
- **`gtboost studio`.** A video-editor-style viewer for 15 published projects: library, laptop and phone preview, device and speed controls, and a draggable timeline that also works from the keyboard.
- **A terminal that runs real checks.** `audit` calls PageSpeed Insights through a PHP proxy; `dominio` asks Registro.br's public RDAP service whether a `.br` name is taken.
- **Structured data** for Organization, WebSite, Service and FAQPage, plus canonical, Open Graph, sitemap and a `noindex` 404.

![gtboost studio: project library on the left, laptop and phone preview in the centre, properties on the right](docs/screenshots/studio.webp)

## Measured results

Lighthouse on a local server, version 0.4.0:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 93 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Mobile LCP 2.9 s, CLS 0, TBT 150 ms. Desktop LCP 0.5 s, CLS 0, TBT 0 ms.

Page weight over gzip: HTML 19 KB, CSS 19 KB, JS 17 KB, plus one 90 KB variable font used for every text style.

## Engineering notes

- **No dependencies by choice.** The target host is shared cPanel with PHP and no Node.js, so the site ships as files. See [`docs/DECISIONS.md`](docs/DECISIONS.md) D-001 and D-004.
- **Security headers in `.htaccess`.** HTTPS and HSTS, a Content-Security-Policy that allows only same-origin resources (the single inline script is pinned by hash), `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`. Details in [`docs/SECURITY.md`](docs/SECURITY.md).
- **The API key never reaches the browser.** [`public_html/api/pagespeed.php`](public_html/api/pagespeed.php) reads the key from a file outside the web root, accepts only public hostnames so it cannot be used as an open proxy, allows 5 tests per IP every 10 minutes and caches each result for an hour.
- **Motion is optional.** Every animation is disabled under `prefers-reduced-motion`, and canvas effects pause when off screen.
- **One variable font, self-hosted.** Archivo's width axis does the work of a second typeface. Tokens are documented in [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Run it locally

```bash
npx http-server public_html -p 8080
```

On Windows, double-click `ver-site.bat`. Opening `index.html` straight from disk also works, but Chrome blocks the font on `file://`.

## Deploy

Upload the contents of `public_html/` to the host's web root, including `.htaccess`. For the `audit` command, copy `gtboost-config.example.php` to `gtboost-config.php` one level above the web root and add a PageSpeed Insights API key.

The GitHub Pages preview is built by [`scripts/build_pages.py`](scripts/build_pages.py), which copies the site, prefixes root-absolute links with the repository path and marks every page `noindex` so the preview never competes with the production domain.

## Repository layout

```
public_html/     the site as deployed
  api/           PageSpeed proxy (PHP)
  assets/        css, js, font, images
docs/            architecture, design system, security, SEO strategy, decisions
scripts/         GitHub Pages preview build
```

Documentation and site copy are in Brazilian Portuguese.

## Notes on this public copy

The contact number is a placeholder. Brand names shown in the project gallery belong to their owners; those sites are independent broker sites, not the operators' official sites.

© Gabriel Trovó. All rights reserved. The Archivo typeface is licensed under the SIL Open Font License.

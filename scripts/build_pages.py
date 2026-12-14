"""Prepare public_html for a GitHub Pages preview.

Production is an Apache host serving the site from the domain root, with the
real robots directives. The preview lives under /<repo>/ on github.io, so this
script copies the site and makes two changes to the copy only:

1. Root-absolute links (href="/...", src="/...") get the repository prefix.
2. Every page is marked noindex, so the preview never competes with the
   production domain in search results.

Usage: python scripts/build_pages.py <base-path> [out-dir]
"""

from __future__ import annotations

import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public_html"

ROOT_LINK = re.compile(r'\b(href|src)="/(?!/)([^"]*)"')
ROBOTS_META = re.compile(r'<meta name="robots" content="[^"]*">')
NOINDEX = '<meta name="robots" content="noindex, nofollow">'


def build(base: str, out: Path) -> int:
    base = "/" + base.strip("/") if base.strip("/") else ""
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree(SOURCE, out, ignore=shutil.ignore_patterns(".htaccess", "api"))

    pages = 0
    for page in out.rglob("*.html"):
        html = page.read_text(encoding="utf-8")
        html = ROOT_LINK.sub(lambda m: f'{m.group(1)}="{base}/{m.group(2)}"', html)
        if ROBOTS_META.search(html):
            html = ROBOTS_META.sub(NOINDEX, html, count=1)
        else:
            html = html.replace("<head>", f"<head>\n  {NOINDEX}", 1)
        page.write_text(html, encoding="utf-8")
        pages += 1

    (out / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
    (out / "sitemap.xml").unlink(missing_ok=True)
    (out / ".nojekyll").write_text("", encoding="utf-8")
    return pages


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    target = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "_site"
    print(f"{build(sys.argv[1], target)} pages written to {target}")

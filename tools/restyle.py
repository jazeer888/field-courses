"""Put the current Field Courses design (tools/design/) on existing course pages.

Run it after changing anything in tools/design/. Content, widgets and saved progress
are untouched: only the styles, top bar, hero, shell and boot code are replaced.
Safe to run repeatedly; with unchanged design files it changes nothing.

usage: python3 tools/restyle.py [slug ...]        (default: every course in courses/)
       python3 tools/restyle.py --check [slug ...] (exit 1 if any page is out of date)
"""
import pathlib
import sys

import fc

ROOT = fc.HERE.parent
args = sys.argv[1:]
check = "--check" in args
slugs = [a for a in args if a != "--check"] or sorted(p.parent.name for p in (ROOT / "courses").glob("*/index.html"))

stale = []
for slug in slugs:
    page = ROOT / "courses" / slug / "index.html"
    old = page.read_text()
    new = fc.apply(old, slug)
    if new == old:
        print("up to date", slug)
    elif check:
        stale.append(slug)
        print("out of date", slug)
    else:
        page.write_text(new)
        print("restyled", slug)
if stale:
    sys.exit(f"run: python3 tools/restyle.py {' '.join(stale)}")

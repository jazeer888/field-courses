"""Build course pages from source files in tools/courses/<slug>/.

Each course folder holds:
  course.json  slug, title, desc, kicker ("a · b · c" chips), src (hero subtitle, HTML),
               light / dark accent tokens, reviewed, disclaimer,
               widgets: names of shared widget packs in tools/widgets/ (<name>.js + optional <name>.css)
  content.js   the M content array and D data, then a line /*@@WIDGETS@@*/,
               then the course's own widgets (W.name = function(el){...})
  style.css    optional: the course's own CSS (diagrams, widget layouts)

The page gets the current design from tools/design/, so a new course looks like the rest.

usage: python3 tools/build.py [slug ...]          (default: every course in tools/courses/)
       python3 tools/build.py --check [slug ...]  (exit 1 if a built page differs from courses/)
"""
import json
import sys

import fc

ROOT = fc.HERE.parent
args = sys.argv[1:]
check = "--check" in args
slugs = [a for a in args if a != "--check"] or sorted(p.parent.name for p in (fc.HERE / "courses").glob("*/course.json"))


def build(slug):
    d = fc.HERE / "courses" / slug
    c = json.loads((d / "course.json").read_text())
    assert c["slug"] == slug, f"{slug}: course.json slug is {c['slug']}"
    content, extra = (d / "content.js").read_text().split("/*@@WIDGETS@@*/")
    packs = [fc.HERE / "widgets" / w for w in c.get("widgets", [])]
    widgets = "\n".join(p.with_suffix(".js").read_text().strip() for p in packs)
    css = "\n".join(p.with_suffix(".css").read_text() for p in packs if p.with_suffix(".css").exists())
    if (d / "style.css").exists():
        css += "\n" + (d / "style.css").read_text()
    engine = fc.design("engine.js").replace("@@SLUG@@", slug).replace("@@SHELL@@", fc.shell(c.get("refp", "")))
    page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{c['desc']}">
<style>:root{{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}body{{margin:0;font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}}img{{max-width:100%}}[hidden]{{display:none!important}}</style>
<title>{c['title']}</title>
{fc.EARLY}
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{fc.FONTS}
{fc.style(c['light'], c['dark'], css)}
</head>
<body>
{fc.top(c['kicker'], c['title'], c['src'])}
  <div class="layout">
    <nav class="rail" id="rail" aria-label="Modules"></nav>
    <main class="lesson" id="lesson"></main>
  </div>
  <footer class="foot">
    <span>Last reviewed: {c['reviewed']}</span>
    <a href="https://github.com/jazeer888/field-courses/issues/new?template=error-report.md&amp;title=%5B{slug}%5D+" target="_blank" rel="noopener">Found an error? Report it</a>
    <a href="https://github.com/jazeer888/field-courses" target="_blank" rel="noopener">★ Star on GitHub</a>
    <span>Content <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · Code MIT</span>
    <span>{c['disclaimer']}</span>
  </footer>
</div>

<script>
(function(){{
"use strict";

/* ---------- course content ---------- */
{content.strip()}

{engine}
{widgets}

/* ---------- course-specific widgets ---------- */
{extra.strip()}

{fc.design("boot.js")}}})();
</script>
</body>
</html>
"""
    return fc.apply(page, slug)  # a no-op on a fresh build; guards against the two drifting apart


stale = []
for slug in slugs:
    new = build(slug)
    out = ROOT / "courses" / slug / "index.html"
    if out.exists() and out.read_text() == new:
        print("up to date", slug)
    elif check:
        stale.append(slug)
        print("differs", slug)
    else:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(new)
        print("built", slug, len(new), "bytes")
if stale:
    sys.exit(f"run: python3 tools/build.py {' '.join(stale)}")

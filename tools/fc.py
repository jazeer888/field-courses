"""Shared pieces of the Field Courses page design, used by build.py and restyle.py.

The design lives in tools/design/:
  base.css   design system v2 (tokens, layout, every engine and widget class).
             @@ACCENT_LIGHT@@ / @@ACCENT_DARK@@ are filled with the course's accent tokens.
  shell.js   rail, lesson, quiz rendering and navigation.
             @@REFP@@ is the prefix for module reference chips ("Book · " for book companions).
  boot.js    Start over, theme toggle, keyboard navigation, first render.
  engine.js  state and the generic sorter, used only when building a new course.
             @@SLUG@@ and @@SHELL@@ are filled in by build.py.

apply() puts the current design on a course page. It accepts both pages that already
use this design (it refreshes them, and changes nothing when the design files are
unchanged) and pages in the first, pre-v2 design (it converts them).
"""
import pathlib
import re

HERE = pathlib.Path(__file__).parent
DESIGN = HERE / "design"

FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..700;'
         '1,14..32,400..700&family=Instrument+Serif&family=JetBrains+Mono:wght@400;600&display=swap">')
EARLY = '<script>try{var t=localStorage.getItem("fc-theme");if(t&&t!=="auto")document.documentElement.dataset.theme=t}catch(e){}</script>'
SPECIFIC = "\n\n/* ---------- course-specific ---------- */\n"
ACC = r"--accent:[^;]+; --accent-ink:[^;]+; --accent-soft:[^;]+;"
FONTS_RE = r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]+">'
V1_GLO = ".glo dt:nth-last-of-type(1),.glo dd:last-child{border-bottom:0}\n"

I = lambda body: f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{body}</svg>'
RESTART = I('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>')


def design(name):
    return (DESIGN / name).read_text()


def style(light, dark, specific=""):
    """The page's <style> block: base design with the course accents, then course-specific CSS."""
    css = design("base.css").replace("@@ACCENT_LIGHT@@", light).replace("@@ACCENT_DARK@@", dark).rstrip()
    specific = specific.strip()
    return "<style>\n" + css + (SPECIFIC + specific if specific else "") + "\n</style>"


def top(kicker, title, src):
    """Sticky top bar, then the opening of .app with the hero. kicker is "a · b · c"."""
    short = title.replace(" Field Course", "")
    chips = "".join(f'<span class="chip{" lead" if i == 0 else ""}">{c}</span>' for i, c in enumerate(kicker.split(" · ")))
    return f'''<header class="topbar">
  <div class="in">
    <a class="brandlink" href="../../" aria-label="All Field Courses"><span class="logo" aria-hidden="true">F</span><span>Field Courses</span></a>
    <span class="crumb"><span class="sep">/</span><span>{short}</span></span>
    <div class="tb-right">
      <div class="tprog" aria-live="polite" title="Course progress"><svg class="pring" viewBox="0 0 36 36" aria-hidden="true"><circle class="tr" cx="18" cy="18" r="15.5"/><circle class="pr" id="progRing" cx="18" cy="18" r="15.5" stroke-dasharray="97.39" stroke-dashoffset="97.39"/></svg><span><b id="progTxt">0%</b><span class="lbl"> complete</span></span></div>
      <button class="tbtn" id="resetBtn" type="button">{RESTART}<span class="lab">Start over</span></button>
      <button class="iconbtn" id="themeBtn" type="button" aria-label="Theme"></button>
    </div>
  </div>
  <div class="bar" aria-hidden="true"><i id="progBar" style="width:0%"></i></div>
</header>
<div class="app">
  <section class="hero">
    <div class="hero-main">
      <div class="chips">{chips}</div>
      <h1>{title}</h1>
      <p class="src">{src}</p>
    </div>
    <aside class="resume" id="resume" aria-label="Your progress"></aside>
  </section>'''


def shell(refp):
    return design("shell.js").replace("@@REFP@@", refp)


def apply(s, name="page"):
    """Return page s with the current design applied."""
    v1 = '<header class="top">' in s

    # fonts and the early theme script (it sets the saved theme before first paint)
    s, n = re.subn(FONTS_RE, FONTS, s)
    assert n == 1, f"{name}: expected one Google Fonts link, found {n}"
    if EARLY not in s:
        s = s.replace("</title>\n", "</title>\n" + EARLY + "\n", 1)
        assert EARLY in s, f"{name}: no </title> line"

    # CSS: keep the course's accents and course-specific rules, replace the rest
    if v1:
        a = s.index("<style>\n/* Layout")
        b = s.index("</style>", a) + len("</style>")
        css = s[a:b]
        specific = css[css.index(V1_GLO) + len(V1_GLO):css.index("@media (max-width:860px)")]
        if ".meter i{display:block;height:100%;background:var(--budget)" in css:  # amber meters (SRE), not the v2 default
            specific = specific.strip() + "\n.meter i{background:var(--budget)}\n.meter.over i{background:var(--bad)}"
    else:
        a = s.index("<style>\n/* Field Courses design system v2")
        b = s.index("</style>", a) + len("</style>")
        css = s[a:b]
        specific = css[css.index(SPECIFIC) + len(SPECIFIC):-len("\n</style>")] if SPECIFIC in css else ""
    accs = re.findall(ACC, css)
    assert len(accs) >= 2, f"{name}: accent tokens not found"
    s = s[:a] + style(accs[0], accs[1], specific) + s[b:]

    # top bar and hero
    if v1:
        m = re.search(r'<div class="app">\s*<header class="top">(.*?)</header>', s, re.S)
        h = m.group(1)
        kicker = re.search(r'<div class="kicker">(.*?)</div>', h).group(1)
    else:
        m = re.search(r'<header class="topbar">.*?<section class="hero">(.*?)\n  </section>', s, re.S)
        h = m.group(1)
        kicker = " · ".join(re.findall(r'<span class="chip[^"]*">(.*?)</span>', h))
    assert m, f"{name}: header not found"
    title = re.search(r"<h1>(.*?)</h1>", h).group(1)
    src = re.search(r'<p class="src">(.*?)</p>', h, re.S).group(1)
    s = s[:m.start()] + top(kicker, title, src) + s[m.end():]

    # engine: shell and boot belong to the design; state, content and widgets stay
    refp = "Book · " if '<span class="ref">Book · ' in s else ""  # book companions prefix their chips
    a = s.index("/* ---------- shell ---------- */")
    b = min(s.index(k, a) for k in ("/* ---------- generic sorter", "/* ---------- widgets ---------- */") if k in s[a:])
    s = s[:a] + shell(refp) + s[b:]
    a = s.index("/* ---------- boot ---------- */")
    b = s.index("})();\n</script>", a)
    return s[:a] + design("boot.js") + s[b:]

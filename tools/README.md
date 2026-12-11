# Course tools

Every course is one self-contained HTML file in `courses/<slug>/index.html`. These tools keep
all of them on the same design. They need only Python 3; there is nothing to install.

```
tools/
  design/            the shared design (one place to change the look of every course)
    base.css         design system: tokens, light/dark themes, layout, every engine and widget class
    shell.js         module rail, lesson, quiz, navigation
    boot.js          Start over, theme toggle, keyboard navigation, first render
    engine.js        saved state and the generic sorter, for new builds
  widgets/           widget packs shared by several courses (.js, and optional .css)
  courses/<slug>/    sources for courses that are built from parts
    course.json      title, description, chips, subtitle, accent colours, footer text, widget packs
    content.js       the M content array and D data, then /*@@WIDGETS@@*/, then course-only widgets
  fc.py              shared code: assembles the style block, top bar, hero, shell and boot
  build.py           builds courses/<slug>/index.html from tools/courses/<slug>/
  restyle.py         puts the current design on existing course pages
```

## Change the design of every course

Edit the files in `tools/design/`, then:

```bash
python3 tools/restyle.py
```

Only the style block, top bar, hero, shell and boot code are replaced. Each page keeps its content,
widgets, accent colours, course-specific CSS, and its learners' saved progress. Running it again
changes nothing. `python3 tools/restyle.py --check` exits with an error if any page is out of date.

## Add a new course

Either way, the new course gets the current design.

**Built from parts** (the Well-Architected courses work this way):

1. Copy one folder in `tools/courses/`, rename it to the new slug and edit `course.json`.
   - Pick an accent colour pair, one for light mode and one for dark mode.
   - The `kicker` is split on " · " into the chips above the title. The first chip is highlighted.
   - Add `"refp": "Book · "` for a book companion, so module references read "Book · Ch 5".
2. Write `content.js`. Course-only widgets go after the `/*@@WIDGETS@@*/` line.
3. Run `python3 tools/build.py <slug>`.

**From a single HTML page** (for example a course made with the interactive-course-builder skill):

1. Save it as `courses/<slug>/index.html`. Either the current markup or the first Field Courses
   design works.
2. Run `python3 tools/restyle.py <slug>`. The script converts the page to the current design.

Then, for both:

- Add a card to `index.html` and a row to `README.md`.
- Run `python3 tests/smoke.py`.

`python3 tools/build.py --check` confirms that the built pages in `courses/` match their sources.
The SRE Workbook and AI Agent Security pages have no sources in `tools/courses/`; edit those pages
directly and use `restyle.py` for design changes.

## Page contract

The scripts and the smoke test rely on these markers and IDs. Keep them when you edit a page by hand:

- **Script section comments**, in this order:
  1. `/* ---------- course content ---------- */`
  2. `state`
  3. `shell`
  4. `generic sorter` or `widgets`
  5. `boot`
- **The script ends with** `})();` and `</script>`.
- **Style block**: it starts with the design-system comment. The page's own CSS goes after
  `/* ---------- course-specific ---------- */`.
- **IDs**: `#rail`, `#lesson`, `#next`, `#back`, `#progTxt`, `#progBar`, `#progRing`, `#resetBtn`,
  `#themeBtn`, `#resume`.

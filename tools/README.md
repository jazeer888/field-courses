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
    core.js          helpers, card reveal, stage picker, D-driven sorters/cards/stages, results widget
    diagrams.js/.css inline SVG diagrams in the course accent: boxes, arrows, figures, step-throughs
    well-architected.js  availability, cost, deployment, scaling and review widgets, plus the
                     framework diagrams (one store architecture, shared responsibility, …) driven by D.cloud
  courses/<slug>/    sources for courses that are built from parts
    course.json      title, description, chips, subtitle, accent colours, footer text, widget packs
    content.js       the M content array and D data, then /*@@WIDGETS@@*/, then course-only widgets
    style.css        optional CSS for this course only (diagrams, course-only widgets)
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

**Built from parts** (the Well-Architected and Workload Identity courses work this way):

1. Copy one folder in `tools/courses/`, rename it to the new slug and edit `course.json`.
   - Pick an accent colour pair, one for light mode and one for dark mode.
   - The `kicker` is split on " · " into the chips above the title. The first chip is highlighted.
   - Add `"refp": "Book · "` for a book companion, so module references read "Book · Ch 5".
2. Write `content.js`. Course-only widgets go after the `/*@@WIDGETS@@*/` line.
   - List `"core"` in `widgets` for the shared pieces. It turns each key of `D.sorters`, `D.cards`
     and `D.stages` into a widget named `sort_<key>`, `cards_<key>` or `stages_<key>`, and provides
     `results`, which needs `D.goodMsg`, `D.reviseMsg`, `D.checkTitle`, `D.checklist` and
     `D.readNext` (a list of `[title, url]`).
   - Put CSS that only this course needs in `style.css` next to `content.js`.
   - Plan the diagrams with the modules: a big-picture step-through in "Start here" (revisited in the
     final review) and a simple diagram next to each mechanism, flow or comparison. List `"diagrams"`
     in `widgets` and see the next section.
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

## Diagrams

Every course explains its ideas with diagrams as well as text. The `diagrams` pack draws them as
inline SVG, so they use the course's accent colour and follow light and dark mode.

- `node(key,x,y,w,h,title,[sub lines],on)` draws a box and `arrow(id,path,on,label,x,y)` draws an
  arrow. Start each SVG with `MK(id)`, using the same `id` as its arrows. Wrap a box in
  `<g class="no">` or `<g class="ok">` for red or green.
- **Step-through:** `stepFlow(el,key,render,steps)` adds Previous / Next buttons. `render(hl)`
  returns the SVG with the keys in `hl.nodes` and `hl.arrows` highlighted. A first step with
  `all:true` is an overview.
- **Diagram in a text step:** use a getter, because the drawing code is defined after `M`:
  `get html(){return \`<p>…</p>${dgWrap(mySVG(),"caption")}\`;}`. Add `wide:true`.
- Use a viewBox about 760 wide. On phones the diagram scrolls sideways and jumps to the highlighted part.
- Check every diagram in screenshots in light mode, dark mode and at phone width.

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

# Kingdom 4321

The official website for Kingdom 4321.

Live at: **https://kingdom4321.com**

> This README is kept up to date continuously as the project grows. Claude
> updates it after each meaningful piece of work.

## Tech stack

Plain static HTML, CSS, and JavaScript. No build step, no framework, no
external dependencies. Hosted on GitHub Pages.

One `index.html` serves every screen size. The CSS is split into
`css/tokens.css` (colors, fonts, shared base styles), `css/mobile.css`
(the mobile first layout, loaded unconditionally), and `css/desktop.css`
(loaded only at 960px and up, so it overrides `mobile.css` above that
width). `404.html` uses the same three files.

`index.html` wraps the page in `.page-shell`, with two real children:
`.main-column` (masthead, nav, lead section, the three record and
plans columns, and the footer) and `.rail-content` (a stats panel and
a migration panel). Below 1200px, `css/mobile.css` flattens both
wrappers with `display: contents` and gives every section an explicit
flex `order`, so the page reads top to bottom exactly as it always
has: lead, stats, columns, migrate. At 1200px and up, `css/desktop.css`
turns `.page-shell` into two real flex columns, with `.rail-content`
stretched to the full page height so its stats panel (sticky to the
top) and migration panel (sticky to the bottom) both stay in view for
the whole scroll.

## Local preview (PowerShell)

Either open the file directly:

```powershell
Invoke-Item .\index.html
```

Or serve it locally (recommended, so relative paths behave the same as on
GitHub Pages):

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000 in your browser.

## Completed

- 2026-12-21: Repo scaffolded: `index.html` coming-soon page, `styles.css`,
  `404.html`, `CNAME` (`kingdom4321.com`), `.nojekyll`, `robots.txt`,
  `.gitignore`, `CLAUDE.md`, `PLAN.md`, `README.md`.
- 2026-12-21: Added a Development Rules section to CLAUDE.md, removed all
  em and en dashes from the repo, and added `scripts/check-dashes.ps1` to
  catch them going forward.
- 2026-12-21: Built the real homepage from the design reference images:
  masthead, nav, lead section, stats strip, KvK record, plans, guide
  columns, and a migration box, with a light and dark theme. Self hosted
  Archivo Narrow, Source Serif 4, and IBM Plex Mono as subset WOFF2 files
  under `assets/fonts/`. Updated `404.html` to match. Sections with no
  real content yet show a plain "Coming soon" (see PLAN.md for the list).
- 2026-12-21: Reshaped the homepage for desktop while keeping the mobile
  layout intact. Split the single `styles.css` into `css/tokens.css`,
  `css/mobile.css`, and `css/desktop.css` (the last loaded only at 960px
  and up), fixed horizontal rules that ran edge to edge instead of
  staying inside the page container, and gave the lead section, stats
  strip, record and plans columns, and migration box a layout fitted to
  wide screens.
- 2026-12-21: Rebuilt the desktop layout again around a right rail
  (`css/desktop.css` and `index.html` only, `css/mobile.css` untouched).
  The stats panel ("The kingdom today") and the migration panel now sit
  in a sticky column beside the main content instead of running full
  width. Added two decorative fading stripes either side of the main
  column, and seven placeholder nav links ("Place") to see how a busier
  nav wraps; both are hidden on mobile by the HTML `hidden` attribute
  and only switched on in `css/desktop.css`.
- 2026-12-21: Fixed three defects in that rail (it was far wider than
  its clamp cap, the migration panel scrolled out of view instead of
  staying put, and its top rule did not line up with the masthead
  rule). The CSS grid trick behind it had a real limitation (a Chromium
  quirk where a row-spanning sticky item inflates the first row it
  spans), so the structure changed to plain flexbox: `.page-shell` now
  wraps two real siblings, `.main-column` and `.rail-content`, which
  needed `css/mobile.css` edits too (flattened with `display: contents`
  and given an explicit order, so mobile still renders pixel identical
  to before). Below 1200px wide, the rail stacks under the lead section
  in normal flow; at 1200px and up it is the sticky two column layout.

## Planned features

- Lore / history page
- Kingdom map
- Laws / charter page
- Members & roles page
- News / announcements
- Gallery
- Deeper Discord integration
- Project page at the domain root with the kingdom site moved into an
  unlisted preview folder until the March opening (see PLAN.md backlog)
- Bigger, higher contrast stats numbers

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

At 960px and up the homepage becomes a two column layout: a main
column (masthead, nav, lead section, the three record and plans
columns, and the footer) beside a sticky right rail (a stats panel and
a migration panel). `main#content` uses `display: contents` on desktop
so those sections can sit beside the header and footer in one CSS grid,
without changing their order in the HTML, which is what mobile still
reads top to bottom.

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

## Planned features

- Lore / history page
- Kingdom map
- Laws / charter page
- Members & roles page
- News / announcements
- Gallery
- Deeper Discord integration

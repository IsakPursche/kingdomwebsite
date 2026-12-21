# Kingdom 4321

The official website for Kingdom 4321.

Live at: **https://kingdom4321.com**

> This README is kept up to date continuously as the project grows. Claude
> updates it after each meaningful piece of work.

## Tech stack

Plain static HTML, CSS, and JavaScript. No build step, no framework, no
external dependencies. Hosted on GitHub Pages.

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
  columns, and a migration box, with a light and dark theme (`styles.css`,
  `script.js`). Self hosted Archivo Narrow, Source Serif 4, and IBM Plex
  Mono as subset WOFF2 files under `assets/fonts/`. Updated `404.html` to
  match. Sections with no real content yet show a plain "Coming soon" (see
  PLAN.md for the list).

## Planned features

- Lore / history page
- Kingdom map
- Laws / charter page
- Members & roles page
- News / announcements
- Gallery
- Deeper Discord integration

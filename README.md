# Kingdom 4321

Live at: **https://kingdom4321.com**

> This README is kept up to date continuously as the project grows. Claude
> updates it after each meaningful piece of work.

## What is live right now

Until the kingdom opens in March, the domain root is a project page for
"Kingdom 4321" (a separate, static page: banner, animated smoke, a 2x2
info grid, and a Discord join button), not the kingdom's own site. The
kingdom site itself is being developed in the meantime at an unlisted
preview path. That path is deliberately not written anywhere in this
repo (not here, not in `CLAUDE.md`, not in `robots.txt`); if you are an
admin and need to see it, ask Isak privately for the link.

## Tech stack

Plain static HTML, CSS, and JavaScript. No build step, no framework, no
external dependencies. Hosted on GitHub Pages.

- `index.html`, `css/project.css`, `js/project.js`: the project page
  currently live at the domain root.
- `404.html`: the site wide not-found page (GitHub Pages serves this one
  file for any bad path on the whole domain), styled to match the
  project page.
- `assets/fonts/`: self hosted WOFF2 fonts shared by both the project
  page and the kingdom site, referenced with root-absolute paths
  (`/assets/fonts/...`) so they resolve the same from any depth.
- `assets/project/`: the project page's pixel art (banner, countdown
  digits, explosion frames, smoke), converted from the original
  reference JPGs to PNG.
- The kingdom site itself (its own `index.html`, `css/`, `script.js`)
  lives at the unlisted preview path mentioned above. It keeps its own
  mobile/desktop CSS split, theme toggle, and rail layout exactly as
  before the move.

## Local preview (PowerShell)

Serve the repo locally, so root-absolute paths behave the same as on
GitHub Pages:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000 for the project page. The preview path
works the same way, served from the same local server.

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
- 2026-12-21: Built the project page now live at the domain root and
  moved the kingdom site to an unlisted preview path (see PLAN.md
  backlog). Self hosted Pixelify Sans and Nunito for the project page.
  Converted the project's reference JPGs to PNG (cleaning up JPEG noise
  in the black background and removing the banner's baked-in smoke).
  Rewrote the root `404.html` to match the project page's look. Fixed
  the kingdom site's font paths to be root-absolute after the move.
- 2026-12-21: First round of fixes on the project page. Sped the intro
  up a lot (about 3.5s total, every timing now in one constants block at
  the top of `js/project.js`). Removed the animated smoke puffs around
  the banner entirely, markup, CSS, and keyframes (they looked fake and
  showed a visible dark box around each puff); the intro still uses
  `smoke.png` for its brief one-shot puff right after the explosion.
  Rebuilt the background: stars and hills are now small inline SVG data
  URIs animated with `transform` only (`will-change: transform`, linear,
  no `steps()`), instead of animating box-shadow/clip-path, since that
  was causing visible jank. On desktop, from about 900px wide (and tall
  enough), the whole page now fits one screen with no scrollbar: sizes
  are `clamp()`ed off the viewport so text shrinks instead of overflowing
  or getting clipped; below that it scrolls normally.
- 2026-12-21: Second round of fixes. Removed all smoke, including the
  intro's one-shot puff (`assets/project/smoke.png` deleted). Rebuilt
  `assets/project/banner.png` with connected-component analysis (keep
  only the four numeral blobs, zero out every smaller stray speck) so
  the loose pink pixels that were floating under the digits are gone.
  Row labels now use Nunito 800 instead of Pixelify Sans (illegible at
  that size), and panel heading/body/row text all size with `clamp()`.
  Enlarged the banner logo to about 26-28vh. Fixed the intro so the "4"
  is never skipped: the countdown no longer starts until the frame
  images are decoded and fonts are ready (with a safety timeout), after
  a short deliberate black pause; also guards against a back/forward
  cache restore replaying it. Added the new "About us" and "What we are
  looking for" copy.
- 2026-12-21: Resolved the panel grid fit problem from the second round
  without shrinking any text below its mandated size: widened the grid
  to `min(1200px, 74vw)`, let each panel row size to its own content
  instead of forcing equal heights, trimmed padding/gaps a bit further
  (keeping at least 24px clear around the join button), and made the
  logo scale from about 26-28vh on tall windows down to about 18vh on
  short ones. The one screen, no scroll desktop layout now only turns on
  at 900px wide and 700px tall and up, which is where it actually fits;
  below that the page scrolls normally with the same layout, nothing
  clipped. Verified with scrollHeight vs innerHeight: fits with no
  scroll at 1920x950, 1536x730, and 2560x1300; scrolls normally at
  1366x650 and 1280x620.
- 2026-12-21: Third round of fixes. The join button now has its own
  strip row in the grid (`grid-template-rows: auto auto auto`, centered
  and spanning both columns) instead of sitting absolutely on top of
  the grid, so it can no longer cover panel text; the bottom two panels
  share one height and a flush top line, the top two still size
  independently. Shortened the "Why us" copy to the given wording. Slowed
  the explosion down (each frame has its own duration with an ease-out
  scale, a short pause now separates the countdown from the explosion)
  and bumped the flash to 120ms; see PLAN.md for the exact measured
  timeline. The extra button row still fit the one screen sizes on the
  first try, confirmed the same way as the second round plus a bounding
  box check that the button never intersects any panel.
- 2026-12-21: Fourth round: the logo and panel grid had no breathing
  room at some one screen sizes (logo touching the top edge, its shadow
  touching the panels, panels' bottom border running off the screen),
  caused by the centered grid's content height slightly exceeding its
  available space. Shrank the logo further and trimmed the grid's row
  gap and panel padding (not text), and reserved explicit minimum
  clearances (16px above the logo, 20px below it, 24px below the
  panels) as clamp() floors. Verified by measuring the actual rendered
  gaps at 1920x950, 1536x730, 1914x934, and 2560x1300: see PLAN.md.

## Planned features

- Lore / history page
- Kingdom map
- Laws / charter page
- Members & roles page
- News / announcements
- Gallery
- Deeper Discord integration
- Bigger, higher contrast stats numbers (kingdom site)
- The March swap: kingdom site back to the domain root, project page
  moved to its own place (see PLAN.md backlog)

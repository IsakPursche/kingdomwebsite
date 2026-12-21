# Roadmap

## Phase 1: Launch

- [x] Coming-soon placeholder page (`index.html`)
- [x] Custom 404 page
- [x] Repo scaffolded, `CNAME` set to `kingdom4321.com`
- [x] Development rules documented in CLAUDE.md
- [x] Dash check script (`scripts/check-dashes.ps1`)
- [ ] DNS pointed at GitHub Pages (manual, done by Isak)
- [ ] GitHub Pages enabled (Settings, Pages: branch `main`, root) (manual)
- [ ] HTTPS enforced once GitHub issues the certificate (manual)

## Phase 2: Full Homepage

- [x] Replace coming-soon page with a real homepage
- [x] Light and dark theme, self hosted fonts
- [x] Desktop layout fitted to wide screens, mobile layout kept intact,
      with the split at 960px (`css/tokens.css`, `css/mobile.css`,
      `css/desktop.css`)
- [x] Desktop rail layout: stats and migration panels moved into a
      sticky right rail beside the main column, with decorative
      fading stripes either side of the main column
- [x] Fixed three rail defects: the rail was rendering far wider than
      its clamp(340px, 24vw, 424px) cap, the migration panel scrolled
      away instead of staying in view with stats, and the stats
      panel's rule did not line up with the masthead rule. Restructured
      `index.html` into `.page-shell` > `.main-column` (header, lead,
      columns, footer) and `.rail-content` (stats, migrate) as real
      siblings, which needed `css/mobile.css` edits too: a flex column
      with `display: contents` on both wrappers and explicit `order`
      values, so mobile still renders the exact sequence it always has
      (verified pixel identical at 390px). Below 1200px wide,
      `.page-shell` stays in that flattened, ordered layout (so stats
      and migrate just stack under the lead section, in normal flow,
      no stripes); at 1200px and up, `css/desktop.css` turns it into
      two real flex columns, one of them the sticky rail
- [ ] Navigation shared across pages (currently single page anchors)
- [ ] Remove the seven placeholder "Place" nav links in `index.html`
      (`.nav-placeholder` list items) before the site goes public, or
      replace them with real nav items once more pages exist
- [ ] Remove the temporary `.temp-spacer` block in `index.html` (a
      1200px tall empty div between the columns and the footer, desktop
      only) once there is enough real content to give the page its own
      natural scroll room for testing the sticky rail

### Content still needed on the homepage

These sections currently show a plain "Coming soon" because the real
content does not exist yet. Fill them in once the information is
available:

- [ ] Masthead tagline (currently a plain functional line, not a final one)
- [ ] First newsletter issue: headline, teaser, issue number, and date
- [ ] Stats: power, kills, active players, kingdom rank (remove the
      `is-pending` class from each stat's `<dd>` in `index.html` once a
      real number is in, so it uses the large number style)
- [ ] Scan time for the rail stats panel ("Scanning is not set up yet"
      placeholder in `index.html`), once an automated scan exists
- [ ] KvK record (results for each KvK so far)
- [ ] Plans ahead paragraph
- [ ] Early game guide (and the guide page itself)
- [ ] Migration requirements list

## Phase 3: Lore and History

- [ ] Kingdom history / lore page

## Phase 4: Map

- [ ] Kingdom map page

## Phase 5: Laws or Charter

- [ ] Charter or laws page

## Phase 6: Members and Roles

- [ ] Members / roles page

## Phase 7: News and Announcements

- [ ] Announcements page or section

## Phase 8: Gallery

- [ ] Image gallery page

## Phase 9: Discord Integration

- [ ] Richer Discord integration (e.g. live widget), pending approval of any
      external script/dependency this would require

## Backlog

- [x] Project page at the domain root, kingdom site in an unlisted preview
      path, until the kingdom opens in March.

  Context: the kingdom does not open until March. Until then,
  kingdom4321.com shows a static page for a separate project ("Kingdom
  4321", a pink pixel art design with a countdown and explosion intro),
  completely independent from the kingdom website. The kingdom website
  keeps being developed in the meantime, and other admins can see it at
  an unlisted preview path.

  Done:
  1. The root `index.html` is now the project page: banner, a 2x2 info
     grid, a centered Discord join button, an animated background (stars
     and hills, transform only so it stays smooth), and a fast (about
     3.5s) countdown/explosion/logo-landing intro that plays once per
     session (`css/project.css`, `js/project.js`). On desktop (roughly
     900px and up, with enough height) the whole page fits on one screen
     with no scrolling, sized off the viewport with `clamp()`. Below that
     it scrolls normally, stacked.
  2. The kingdom homepage and its CSS/JS moved into an unlisted subfolder
     (Isak has the path; ask him for it privately, it is intentionally not
     written here). Font `url()`s in its `tokens.css` were changed to
     root-absolute (`/assets/fonts/...`) since fonts stayed shared at the
     repo root rather than duplicating into the preview folder.
  3. The preview's `index.html` has `<meta name="robots" content="noindex,
     nofollow">`. The path is not in `robots.txt`, any sitemap, or the
     project page.
  4. (Still true: an unlisted path is not secret, the repo is public, so
     nobody should put anything sensitive there.)
  5. Still to do in March: swap them. The kingdom site moves to the domain
     root, and the project page moves to its own place (a subfolder such
     as `/project`, or its own domain or repo, to be decided then). Keep
     `CNAME` and `.nojekyll` in place throughout.
  6. Admins should ask Isak privately for the preview path; it is not
     written in README.md, CLAUDE.md, or anywhere else in the repo.

  Notes for later:
  - All smoke is gone, including the intro's one-shot puff after the
    explosion: `assets/project/smoke.png` is deleted and nothing
    references it. The ring shaped reference image looked fake once
    animated (visible dark box around each puff), and that judgment was
    extended to the intro puff too on a second pass. A future version
    needs real hand painted smoke frames, both for a possible banner
    effect and for the intro, if smoke is wanted again at all.
  - An aqua palette variant of the project page design was tried and
    rejected during review. Pink is final.
  - **Decided** (after the full copy made the panel grid not actually fit
    in 50-55vh, see the round 2/3 history below): the panel text sizes
    from item 2 are never shrunk to force a fit. Instead, in order: the
    grid widened to `min(1200px, 74vw)`; the two panel rows size to their
    own content instead of being forced equal height
    (`grid-template-rows: auto auto; align-items: start`); padding/gaps
    were trimmed slightly, keeping at least 24px clear around the join
    button; the logo now scales from about 26-28vh on tall windows down
    to about 18vh on short ones. The one screen, no scroll desktop layout
    only turns on at 900px wide and 700px tall and up (`@media
    (min-width: 900px) and (min-height: 700px)`), which is where it
    actually fits without shrinking text: confirmed with scrollHeight vs
    innerHeight at 1920x950 (fits), 1536x730 (fits), and 2560x1300
    (fits). Below 700px tall, the lock turns off entirely and the page
    scrolls normally with the same 2x2 grid: confirmed at 1366x650 and
    1280x620 (both scroll, nothing clipped). There is no more interim
    clipping anywhere.

- [ ] Make the stats numbers stand out more: bigger, and in the main
      foreground text color instead of the muted one.

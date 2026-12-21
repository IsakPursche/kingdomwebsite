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

- [ ] Project page at the domain root, kingdom site in an unlisted preview
      path, until the kingdom opens in March.

  Context: the kingdom does not open until March. Until then,
  kingdom4321.com should show a static page for a separate project,
  completely independent from the kingdom website. The kingdom website
  keeps being developed in the meantime, and other admins need to be able
  to see it.

  Plan:
  1. The root of the domain (`index.html`) becomes a simple static project
     page: a short project description and one big, prominent "Join"
     button, similar in spirit to the current placeholder. Ask Isak for the
     project name, the description text, and the join link before building
     it. Do not invent any of it.
  2. The current kingdom homepage and all its assets move into an unlisted
     subfolder (a non-obvious path Isak will choose, for admin preview
     only). It must work from the subfolder: check every asset path, font
     path, stylesheet link, and the 404 page.
  3. The preview must not be indexed: add a noindex meta tag to every page
     in it. Do not list the path in `robots.txt`, since that would publish
     it. Do not link to it from the project page.
  4. An unlisted path is not secret: the repo is public, so nobody should
     put anything sensitive there. It is only a way for admins to look at
     the design in progress.
  5. In March: swap them. The kingdom site moves to the domain root, and
     the project page moves to its own place (a subfolder such as
     `/project`, or its own domain or repo, to be decided then). Keep
     `CNAME` and `.nojekyll` in place throughout.
  6. Add a short admin facing note to README.md about how to reach the
     preview, without writing the path in the README, since the repo is
     public. Isak will share the path privately.

- [ ] Make the stats numbers stand out more: bigger, and in the main
      foreground text color instead of the muted one.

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
- [x] Fluid desktop container (about 1680px max width, scaling side
      padding) so wide screens do not sit in a narrow fixed column
- [ ] Navigation shared across pages (currently single page anchors)

### Content still needed on the homepage

These sections currently show a plain "Coming soon" because the real
content does not exist yet. Fill them in once the information is
available:

- [ ] Masthead tagline (currently a plain functional line, not a final one)
- [ ] First newsletter issue: headline, teaser, issue number, and date
- [ ] Stats: power, kills, active players, kingdom rank (remove the
      `is-pending` class from each stat's `<dd>` in `index.html` once a
      real number is in, so it uses the large number style)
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

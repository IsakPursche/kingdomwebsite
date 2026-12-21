# CLAUDE.md

Guidance for Claude Code sessions working on this project.

## What this is

Kingdom 4321's website: a static site hosted on GitHub Pages at the custom
domain **kingdom4321.com**. Repo: `IsakPursche/kingdomwebsite`.

## Site structure decision

Until the March opening, the domain root is a separate project's page, and
the kingdom site lives in an unlisted preview folder for admin eyes only
(see the backlog item in PLAN.md for the full plan; the restructure is
done). Any work on the kingdom site happens inside that preview folder.
Work on the project page happens at the domain root. Ask Isak privately
for the preview path, it is intentionally not written in this repo.

## Development Rules

**Writing and punctuation**

1. Never use em dashes or en dashes anywhere: site copy, code comments,
   commit messages, README, PLAN, CLAUDE.md, anything. Use commas, colons,
   periods, parentheses, or a plain hyphen inside compound words. For ranges
   write "to". This is the number one rule. Run `scripts/check-dashes.ps1`
   before every commit to catch violations (see "Dash check" below).
2. Write copy like a person. Plain, specific, a little dry. No marketing
   filler (seamless, elevate, unleash, journey, crafted, "not just X but Y",
   "in today's world"). No emoji in the UI or copy unless asked. Exclamation
   marks only when truly earned.

**Design: less vibe coded, more human**

3. When there is a choice between a generic AI-looking solution and a more
   deliberate, human one, take the human one. Avoid the usual tells: purple
   to blue gradients, gradient text, glassmorphism, glowing blobs, emoji as
   icons, grids of identical rounded cards, the hero plus three feature
   cards plus CTA template, everything centered, big soft shadows, Inter or
   a default sans for everything.
4. Prefer a restrained palette (a few chosen colors as CSS variables), real
   typographic hierarchy, intentional uneven layouts, hairline rules and
   small handmade details over decoration. Keep animation minimal and
   always respect `prefers-reduced-motion`.
5. Use real content only. Do not invent lore, statistics, names, quotes or
   testimonials. If content is missing, use an obvious marked placeholder
   and add it to PLAN.md.
6. Code should read like a person wrote it: sensible names, comments only
   where they explain why, no comment banners, no dead code, no unused CSS.

**Git and safety**

7. Never commit secrets, tokens, keys, `.env` files or personal data. Check
   `git status` and the diff before every commit.
8. Never run `git push` in any form. The user pushes themselves. Commit
   locally in small logical commits. Never rewrite history (force, rebase,
   amend of pushed commits) without asking.
9. Never delete or rename `CNAME` or `.nojekyll`.
10. Never touch GitHub settings, DNS or the domain.

**Engineering**

11. Plain HTML, CSS and JS. No frameworks, build tools, dependencies, CDNs,
    analytics or trackers without asking first. Self-host fonts as WOFF2
    and check their licenses.
12. Responsive, accessible (semantic HTML, contrast, focus states, alt
    text, keyboard use) and fast. Check at phone width.
13. Ask before big decisions such as theme, structure or new pages. Do not
    guess.
14. After any meaningful work, update README.md (Completed and Planned)
    and PLAN.md before committing.
15. Give commands in PowerShell syntax.

## Tech constraints

- Plain HTML, CSS, and JS only. **No build step, no framework.**
- No external dependencies, CDNs, web fonts, analytics, or trackers unless
  the user explicitly approves them first. Ask before adding any dependency.
- Use a system font stack (no `@font-face` / Google Fonts etc.) unless a
  self-hosted WOFF2 font has been approved.
- Accessibility and responsiveness are required for every page: sufficient
  color contrast, visible `:focus-visible` states, meaningful `alt` text,
  semantic HTML.

## File structure

- `index.html`: the one and only homepage (newsletter style masthead, nav,
  lead section, stats, KvK record, plans, guide, migration box). Do not
  duplicate this into separate mobile and desktop pages.
- `css/tokens.css`: color variables (on `:root`, overridden by
  `[data-theme="dark"]`), `@font-face` rules, and shared base styles that
  look the same at every width
- `css/mobile.css`: the mobile first layout, loaded unconditionally. This
  is the baseline below 960px and must keep looking the way it does today
- `css/desktop.css`: the desktop layout, loaded only via
  `<link media="(min-width: 960px)">`, so its rules override
  `mobile.css` at 960px and up
- `script.js`: theme toggle and the dark mode prompt
- `404.html`: custom not-found page
- `assets/fonts/`: self hosted WOFF2 fonts (Archivo Narrow, Source Serif 4,
  IBM Plex Mono), latin subset, plus their OFL licenses in
  `assets/fonts/licenses/`
- `CNAME`: GitHub Pages custom domain file (`kingdom4321.com`)
- `.nojekyll`: tells GitHub Pages to serve files as-is, skip Jekyll processing
- `robots.txt`
- `.gitignore`
- `design-reference/`: local only design mockups, gitignored, never published
- `scripts/check-dashes.ps1`: scans tracked text files for em and en dashes
- `README.md`, `PLAN.md`, `CLAUDE.md`

**`CNAME` and `.nojekyll` must never be removed or renamed.** Removing
either will break the custom domain or Pages' handling of dotfiles.

**One `index.html`, not separate mobile and desktop pages.** Responsive
behavior lives in the CSS split above, with the breakpoint at 960px.
When a new rule only makes sense on one side of that breakpoint, add it
to `mobile.css` or `desktop.css`, not inline and not in `tokens.css`.

## Dash check

Before pushing, run:

```powershell
.\scripts\check-dashes.ps1
```

It scans tracked text files for em dashes (U+2014) and en dashes (U+2013)
and exits with an error listing the file and line number of any match.

## Discord

Invite link used across the site: `https://discord.gg/kd4321`
External links like this must open in a new tab with
`target="_blank" rel="noopener noreferrer"`.

## Environment

The user works on Windows using PowerShell (not bash/zsh). Give PowerShell
syntax for any commands.

## Workflow rules

- After completing any meaningful piece of work, update `README.md` (the
  "Completed" and "Planned features" sections) and `PLAN.md` (check off /
  update phase items) **before committing**.
- Ask before adding any new dependency or external resource.
- Commit in small, logical commits with clear, descriptive messages.
- Never push. The user pushes themselves.

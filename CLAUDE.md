# CLAUDE.md

Guidance for Claude Code sessions working on this project.

## What this is

Kingdom 4321's website — a static site hosted on GitHub Pages at the custom
domain **kingdom4321.com**. Repo: `IsakPursche/kingdomwebsite`.

## Tech constraints

- Plain HTML, CSS, and JS only. **No build step, no framework.**
- No external dependencies, CDNs, web fonts, analytics, or trackers unless
  the user explicitly approves them first. Ask before adding any dependency.
- Use a system font stack (no `@font-face` / Google Fonts etc.).
- Accessibility and responsiveness are required for every page: sufficient
  color contrast, visible `:focus-visible` states, meaningful `alt` text,
  semantic HTML.

## File structure

- `index.html` — main "Coming Soon" landing page
- `styles.css` — all styles, kept separate from HTML
- `404.html` — custom not-found page
- `CNAME` — GitHub Pages custom domain file (`kingdom4321.com`)
- `.nojekyll` — tells GitHub Pages to serve files as-is, skip Jekyll processing
- `robots.txt`
- `.gitignore`
- `README.md`, `PLAN.md`, `CLAUDE.md`

**`CNAME` and `.nojekyll` must never be removed or renamed.** Removing
either will break the custom domain or Pages' handling of dotfiles.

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

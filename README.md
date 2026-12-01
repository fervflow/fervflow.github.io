# portfolio

A terminal-flavoured personal site: portfolio, CV, and (soon) writing.
Static, bilingual (EN/ES), no tracking, deploys to GitHub Pages.

Live: <https://fervflow.github.io>

## Stack

- [Astro](https://astro.build) 7 — static output, content collections
- Plain CSS with custom properties (two themes: `dark`, `light`)
- ~4 KB of vanilla TypeScript for the shell, palette, theme and clock
- Self-hosted JetBrains Mono via Fontsource
- pnpm + mise (`.mise.toml` pins Node and pnpm)

## Run it

```bash
mise install      # provisions Node + pnpm from .mise.toml
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # -> dist/
pnpm preview
pnpm check        # type + template check
```

## Where things live

```
src/
├─ i18n/ui.ts            every UI string, EN + ES
├─ i18n/utils.ts         useTranslations(lang) -> t(key, vars)
├─ lib/site.ts           name, handle, email, links, stack, availability
├─ lib/url.ts            base-path aware links (GitHub Pages)
├─ lib/projects.ts       project queries + status labels
├─ styles/               tokens.css, base.css, components.css
├─ components/           TopBar, Shell, Pane, ProjectRow, Palette, StatusBar
├─ scripts/              shell.ts, palette.ts, theme.ts, ui.ts
├─ content/projects/     <translationKey>.<locale>.md
├─ views/                page bodies shared by both languages
├─ layouts/Base.astro    head, meta, JSON-LD, frame
└─ pages/                English at /, Spanish at /es/
```

## Adding a string (no hard-coded copy)

1. Add the key to `en` in `src/i18n/ui.ts`.
2. TypeScript now requires it in `es` too — add the Spanish.
3. Use `const t = useTranslations(lang); t("your.key")`.
4. Placeholders: `"shell.unknown": "command not found: {cmd}"` → `t("shell.unknown", { cmd })`.

## Adding a project

Create two files in `src/content/projects/`:

```
my-project.en.md
my-project.es.md
```

Same `translationKey`, same `slug`, `locale: en` / `locale: es`. Fields:
`title`, `summary`, `year`, `status` (`shipped` | `wip` | `archived`),
`stack`, `links.live`, `links.repo`, `order`, `draft`. The body is Markdown.

## Deploying to GitHub Pages

1. Push the repo to GitHub.
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Secrets and variables → Actions → **Variables**:
   - `SITE_URL` = `https://<owner>.github.io`
   - `BASE_PATH` = `/<repo-name>` for a project page, empty for
     `<owner>.github.io`
4. Push to `main`. `.github/workflows/deploy.yml` builds and deploys.

Locally, mirror CI with `.env` (see `.env.example`) or:

```bash
SITE_URL=https://you.github.io BASE_PATH=/portfolio pnpm build
```

Every internal URL goes through `src/lib/url.ts`, so the sub-path works
without edits.

## Keyboard

| key            | action                        |
| -------------- | ----------------------------- |
| `⌘K` / `Ctrl+K` | command palette              |
| `/`            | command palette               |
| `g` then `h p a c` | home / projects / about / contact |
| `Esc`          | close palette                 |

The hero shell understands `help`, `whoami`, `ls projects`, `open <slug>`,
`cat about`, `cv`, `contact`, `theme`, `clear`; `Tab` completes, `↑`/`↓`
walks history. It is pure enhancement: without JS the page is complete.

## Still to do

- [ ] Replace placeholders in `src/lib/site.ts`
- [ ] Write the real case studies (3 × EN + ES)
- [ ] `cv.pdf` in `public/`, then set `cvUrl: "/cv.pdf"`
- [ ] Experience timeline on `/about`
- [ ] OG image (static, mono, one per project) + `og:image` tags
- [ ] Writing section + RSS once there is something to publish
- [ ] Real `SITE_URL` / custom domain

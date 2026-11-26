# San Roque de Sampaloc Parish Website

The parish's public website. Content is managed in Sanity Studio, and the site is hosted on Cloudflare Workers.

- **Parish staff:** start with [docs/HANDOVER.md](docs/HANDOVER.md), then [docs/PARISH-ADMIN-GUIDE.md](docs/PARISH-ADMIN-GUIDE.md).
- **Studio (content editor):** https://san-roque-sampaloc.sanity.studio
- **Developer:** NEXFORA Digital Innovation

## Stack

Next.js 16 (App Router, TypeScript strict, Tailwind CSS v4) · Sanity v5 · Cloudflare Workers via `@opennextjs/cloudflare` · Resend (form email) · Cloudflare Turnstile (spam protection) · Zod · Playwright.

## Local Setup

Requires Node.js 20 or later. On Windows, use `npm.cmd` / `npx.cmd`.

```
git clone https://github.com/sanroquedesampaloc/san-roque-parish.git
cd san-roque-parish
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Run the Studio locally with `npx sanity dev` (http://localhost:3333).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Next.js production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |
| `npx playwright test` | End-to-end tests (`e2e/`) |
| `npm run typegen` | Regenerate `sanity.types.ts` after schema changes |
| `npm run studio:deploy` | Deploy Sanity Studio to sanity.studio |
| `npm run build:cloudflare` | OpenNext build for Cloudflare (used by Workers Builds) |
| `npm run preview` | Build and preview on the local Workers runtime |
| `npm run cf-typegen` | Regenerate Cloudflare binding types |

## Deployment

Pushing to `main` triggers Cloudflare Workers Builds, which runs `npm run build:cloudflare` and then `npx wrangler deploy`. If you change a schema, also run `npm run studio:deploy`. Production environment variables are set in the Cloudflare dashboard. `NEXT_PUBLIC_*` variables must be set for both build and runtime.

## Project Layout

```
src/
  app/                 Routes (App Router). Each folder = one public page
  components/
    home/              Homepage sections
    layout/            Header, footer, mobile nav
    ui/                Shared components (cards, forms, headings…)
    consent/           Cookie consent banner and external-media gate
    seo/               JSON-LD structured data
  lib/                 Helpers: email, Turnstile, rate limit, validation, dates
    actions/           Server Actions for the contact and prayer forms
  sanity/
    schemaTypes/       Content model (documents/ and objects/)
    lib/queries/       GROQ queries
    structure.ts       Studio sidebar layout
e2e/                   Playwright tests
docs/                  Project documentation (see below)
```

## Documentation

| Doc | For |
|---|---|
| [HANDOVER.md](docs/HANDOVER.md) | Handover overview: what was delivered, accounts, sign-off |
| [PARISH-ADMIN-GUIDE.md](docs/PARISH-ADMIN-GUIDE.md) | Staff guide to editing content |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Data flow, forms, caching |
| [CMS-SCHEMA.md](docs/CMS-SCHEMA.md) | Content types and fields |
| [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Design tokens and components |
| [DECISIONS.md](docs/DECISIONS.md) | Architecture decision records |
| [BACKUP-RECOVERY.md](docs/BACKUP-RECOVERY.md) | Backups, restore, environment variables |
| [LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md) | Remaining launch tasks |
| [PROJECT-BRIEF.md](docs/PROJECT-BRIEF.md) | Scope and phases |

Before changing code, read `CLAUDE.md` and `AGENTS.md`. They list the approved stack and what must not be added without approval.

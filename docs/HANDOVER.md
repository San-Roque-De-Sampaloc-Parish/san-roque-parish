# Website Handover — San Roque de Sampaloc Parish

Prepared by NEXFORA Digital Innovation for the parish office and anyone who will look after the website in future.

Start here. This document explains what the parish now owns, how to run it day to day, and where to find the detailed guides. It contains **no passwords or secret keys**. Store those separately, in a place that only authorized parish staff can open.

---

## 1. What Was Delivered

A public parish website, plus a content editor (Sanity Studio) that parish staff use to keep the website up to date without writing code.

### Public pages

| Page | Address | What it shows | Where the content comes from |
|---|---|---|---|
| Home | `/` | Hero, Mass schedule, live Mass, featured announcement, upcoming events, latest homily, sacraments, ministries, columbarium, FAQs, Google reviews, prayer request, visit & contact | Studio (most sections), Google (reviews) |
| About | `/about` | Parish story and clergy | Studio → Parish Settings, Clergy |
| Mass & Sacraments | `/mass-sacraments` | Mass and confession times; each sacrament's requirements | Studio → Parish Settings, Sacraments |
| Ministries | `/ministries` | Parish ministries and organizations | Studio → Ministries |
| News | `/news`, `/news/[article]` | Announcements | Studio → Announcements |
| Events | `/events`, `/events/[event]` | Parish events | Studio → Events |
| Homilies | `/homilies`, `/homilies/[homily]` | Recorded homilies with video | Studio → Homilies |
| Live Mass | `/live` | Facebook Live stream while it's turned on | Studio → Parish Settings → Live Stream |
| Columbarium | `/columbarium` | Niche options, pricing, how to inquire, visiting hours, gallery, FAQs | Studio → Columbarium Page |
| Give / Donate | `/give` | Ways to support the parish | Studio → Parish Settings → Other |
| Prayer Request | `/prayer-request` | Prayer request form, sent to the parish by email | Form → parish inbox |
| Contact | `/contact` | Contact form, map, office details | Studio + form → parish inbox |
| Privacy | `/privacy` | Privacy and cookie notice | Wording in code; contact details from Studio |

### Built-in features

- **Content editing** in Sanity Studio: https://san-roque-sampaloc.sanity.studio
- **Contact and Prayer Request forms.** Each message is emailed to the parish inbox and nothing is saved on the website, so no prayer requests or personal details are stored online.
- **Spam protection** on both forms (Cloudflare Turnstile plus a limit on how often one visitor can submit).
- **Cookie consent.** Google Maps and Facebook Live load only after the visitor allows external media. The site has no analytics or advertising trackers.
- **Search engine and social sharing setup**: a sitemap, robots.txt, the church's details in a format Google reads, and link previews for Facebook and Messenger.
- **Accessibility**, aiming for WCAG 2.1 AA: works with the keyboard, has a skip link, readable colour contrast and image descriptions, and respects visitors who turn off animations.
- **Security headers** that block common attacks such as clickjacking and injected scripts.
- **Automated tests** (Playwright) for the pages, forms, consent, Live Mass and security headers.

---

## 2. Accounts and Services the Parish Owns

Each service below must have a **parish-controlled owner account**: an official parish email, not a developer's or volunteer's personal address. Before handover is complete, confirm the owner of each one and write it down in your private records.

| Service | What it does | Cost | Where to manage it |
|---|---|---|---|
| **Domain registrar** | The website address | Yearly renewal | Your registrar's dashboard |
| **Cloudflare** | Hosts the website, DNS and spam protection (Turnstile) | Free plan | dash.cloudflare.com → Workers & Pages → `san-roque-parish` |
| **Sanity** | Stores all website content and images; hosts the Studio | Free plan | sanity.io/manage |
| **GitHub** | Stores the website's source code; every update to `main` redeploys the site | Free | github.com/sanroquedesampaloc/san-roque-parish |
| **Resend** | Sends form messages to the parish inbox | Free plan | resend.com |
| **Google Cloud** | Supplies the Google reviews on the homepage | Free within the monthly allowance | console.cloud.google.com |
| **Google Business Profile** | The parish's Google listing and reviews | Free | business.google.com |
| **Facebook Page** | Source of the Live Mass stream | Free | facebook.com |

> **Renewals to watch:** the domain is the only thing that expires. If it lapses, the website and the parish email addresses on that domain stop working. Turn on auto-renew and keep the registrar's billing details current.

---

## 3. Everyday Tasks for Parish Staff

Full step-by-step instructions are in **[PARISH-ADMIN-GUIDE.md](PARISH-ADMIN-GUIDE.md)**. In short:

| I want to… | Go to (in Studio) |
|---|---|
| Change Mass, confession or office hours | Parish → Parish Settings → *Schedules* / *Contact* |
| Turn the Live Mass stream on or off | Parish → Parish Settings → *Live Stream* |
| Post news | Content → Announcements → **+ Create** |
| Add an event | Content → Events → **+ Create** |
| Add a homily video | Content → Homilies → **+ Create** |
| Update sacrament requirements | Parish → Sacraments |
| Update columbarium information or prices | Parish → Columbarium Page |
| Add or edit clergy, ministries, FAQs | Parish → Clergy / Ministries / FAQs |
| Change phone, email, address, social links | Parish → Parish Settings → *Contact* / *Social & Links* |

Edits stay as **drafts** until you click **Publish**. After publishing, the website usually updates within seconds. The Live Mass section can take up to about a minute.

**Adding or removing Studio users:** sanity.io/manage → the project → *Members* → *Invite*. Give content editors the **Editor** role. Keep **Administrator** for one or two trusted people.

**Form messages** arrive at the inboxes set as `CONTACT_TO_EMAIL` and `PRAYER_TO_EMAIL` (Section 5). Make sure someone checks these inboxes regularly. To send messages to a different inbox, a developer changes the setting in Cloudflare.

---

## 4. What Needs Attention Before or Soon After Launch

The full checklist is in **[LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)**. These items are the parish's to supply or confirm:

- **Content the parish must confirm or supply:** office hours, confession times, the "Easter Sunday" note in the Sunday schedule, the remaining sacraments, Baptism details, a clergy photo and biography, ministries, and the giving and footer text.
- **The real domain name**, which must be set before the public launch.
- **Inboxes** that will receive form messages, and a verified sending domain in Resend.
- **Account ownership** for every service in Section 2 moved to parish accounts.
- **Who to call for support** after launch, agreed with NEXFORA.

---

## 5. Technical Reference (for a Developer)

This section is for whoever maintains the code in future.

### Stack

Next.js 16 (App Router, TypeScript, Tailwind CSS v4) · Sanity v5 · Cloudflare Workers via `@opennextjs/cloudflare` · Resend · Cloudflare Turnstile · Zod · Playwright.

### Where to read more

| Document | Contents |
|---|---|
| [../README.md](../README.md) | Local setup, scripts, project layout |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Data flow, forms pipeline, caching |
| [CMS-SCHEMA.md](CMS-SCHEMA.md) | Every Sanity content type and field group |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Colours, type, components, accessibility rules |
| [DECISIONS.md](DECISIONS.md) | Why things are built the way they are (ADRs) |
| [BACKUP-RECOVERY.md](BACKUP-RECOVERY.md) | Exporting/restoring content, environment variables |
| [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) | Remaining launch items |
| [PARISH-ADMIN-GUIDE.md](PARISH-ADMIN-GUIDE.md) | Staff guide to Studio |

### How deployment works

1. Push to `main` on GitHub.
2. Cloudflare Workers Builds runs `npm run build:cloudflare`, then `npx wrangler deploy`. Builds run on Cloudflare (Linux), because the adapter doesn't support Windows.
3. **Schema changes** (anything in `src/sanity/schemaTypes/`) also need a Studio deploy: `npm.cmd run studio:deploy`. Run `npm.cmd run typegen` afterwards to regenerate `sanity.types.ts`.

### Environment variables

The full list with comments is in `.env.example`, and [BACKUP-RECOVERY.md](BACKUP-RECOVERY.md) explains what each one is for. In production, set them in Cloudflare → Worker → *Settings → Variables and Secrets*. Variables starting with `NEXT_PUBLIC_` are also needed **at build time**. Store secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `GOOGLE_PLACES_API_KEY`) as encrypted secrets.

### Known limitations

- **Form rate limiting resets when the server restarts.** It is kept in memory, so it is only a second layer; Turnstile is the main spam defence. See ADR-008.
- **The Live Mass section refreshes every 30 seconds** rather than instantly. This was chosen on purpose; see ADR-012.
- **Cache updates can take a short time to reach every region**, because Cloudflare's cache storage (KV) is eventually consistent.
- **The homepage hero video and image are fixed files** in `public/` (`hero-loop.webm`, `hero.png`). Changing them needs a code deploy; they can't be edited in Studio.
- **The privacy page is written into the code**, so any legal wording change needs a developer.
- **The site doesn't save submitted forms.** If an email fails to deliver, the message is lost; Resend's logs show delivery status.
- **No error monitoring (Sentry) or analytics is installed.** Both were approved for later but have not been added.

### Project rules

Read `CLAUDE.md` and `AGENTS.md` in the repository root before changing code. They list the approved stack and what must **not** be introduced without approval: no separate backend or database, no public user accounts, no payments.

---

## 6. Handover Sign-off

| Item | Done | Date | Initials |
|---|---|---|---|
| Parish owns the domain, Cloudflare, Sanity, GitHub, Resend and Google accounts | ☐ | | |
| Developer access removed or reduced as agreed | ☐ | | |
| At least two staff can log in to Studio and publish | ☐ | | |
| Staff walked through the Parish Admin Guide | ☐ | | |
| Both forms tested end to end and received in the parish inbox | ☐ | | |
| First content backup exported and stored safely (see BACKUP-RECOVERY.md) | ☐ | | |
| Support arrangement agreed | ☐ | | |
| Secrets stored somewhere only the parish controls | ☐ | | |

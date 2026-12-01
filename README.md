# eFootball Hub — Tournament Management

**Live:** https://e-football-tournament-ochre.vercel.app

Create, manage, and follow eFootball tournaments. FIFA-style group stages, automatic fixtures, live standings, goal stats, and knockout brackets all the way to a champion — anyone can follow along with a short tournament code.

## Features

**For organizers**
- Create tournaments with configurable groups and participants
- Automatic fixture generation for the group stage
- Enter match results from a dedicated manage dashboard (participants, fixtures, knockout)
- Knockout bracket that advances winners to a champion
- Stage-aware manage tabs that open where the tournament actually is, synced to the URL

**For everyone**
- Follow any public tournament by its short code (e.g. `EFO-8K4P2`)
- Public pages: overview, fixtures, groups, standings, results, knockout bracket, and individual match pages
- Live standings with goal stats, updated as results come in
- Browse all public tournaments

**Accounts**
- Sign up / log in (NextAuth credentials)
- Forgot-password and reset-password flows
- Account settings: change email and password

## Tech stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS (custom token system), Lucide icons, Inter + IBM Plex Mono
- **Database:** PostgreSQL (Neon) via Prisma
- **Auth:** NextAuth.js (credentials provider, bcrypt password hashing)
- **Validation:** Zod
- **Hosting:** Vercel

## Getting started

```bash
npm install
```

Create a `.env` file:

```bash
DATABASE_URL="postgresql://..."        # Neon/Postgres connection string
NEXTAUTH_SECRET="..."                  # any long random string
NEXTAUTH_URL="http://localhost:3000"   # your site URL in production
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Push the schema and run:

```bash
npm run db:push     # or: npm run db:migrate
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | `prisma generate` + production build |
| `npm run start` | Start the production server |
| `npm run lint` | ESLint (Next.js config) |
| `npm run db:push` | Push Prisma schema to the database |
| `npm run db:migrate` | Create and apply a migration |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
src/app/
  page.tsx                        Home (hero + live stats)
  tournaments/                    Public tournament listing
  tournament/[code]/              Public tournament pages
    fixtures/  groups/  standings/  results/  knockout/  match/[matchId]/
  (auth)/                         login, signup, forgot/reset password
  dashboard/                      Organizer area
    tournaments/new/              Create tournament
    tournaments/[id]/             Manage (participants, fixtures, knockout)
    settings/                     Account settings
  about/                          About page
prisma/schema.prisma              User, Tournament, Participant, Group, Match
```

## Recent updates

**2026-12-01 — UI polish + accessibility pass**
- Unslop redesign polish: quiet navy/gold system (gold reserved for trophy moments), flat logo, sentence-case type, retokenized radii, one easing curve
- Hero rebuilt as an asymmetric split with a live product preview (standings + bracket)
- Multi-skill UI/UX audit fixes (score 65 → ~84): AA contrast tokens, every control labeled, dialog focus trap, real Tabs semantics, skip link, error announcements, stage-aware manage tabs with URL sync, participant-delete confirmation, bigger touch targets

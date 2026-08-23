# MBT Sales Operations — Handoff to Claude Code

This file is project context for Claude Code. As of August 2026, **all future
revisions to this site go through Claude Code**, not Cowork/chat sessions.
Everything below reflects the real, current state of the app and its
infrastructure — verified directly against the live Supabase project and
GitHub repo, not just inferred from file names.

## What this app is

A React SPA for MBT's Sales Engineering and Business Development teams to
file Field Contact Reports (FCRs), plan/track monthly coverage (MCP Plan
and MCP Actual), manage Accounts, and route approvals up to the NSM
(Sales) or Commercial AC Head (BD). Approvers and a read-only Viewer role
get a Dashboard, Export Center, and Weekly Report Download for
cross-team reporting.

It shares login and its Supabase database with a separate sister app,
**MBT Project Pipeline** (linked from the sidebar). Auth is single
sign-on across both — see "Auth & roles" below.

## Stack

- React 18 + Vite 6, Tailwind CSS, react-router-dom
- Supabase (Postgres + Auth + RLS + Edge Functions) — no custom backend
- date-fns for all date handling
- xlsx-js-style for styled Excel exports, jsPDF/jspdf-autotable for PDFs, JSZip for zipped bundles
- Deployed as a static build to **GitHub Pages** via GitHub Actions (no server)

## Deployment

`.github/workflows/deploy.yml` — on every push to `main`: `build` job
(`npm ci --legacy-peer-deps && npm run build`, uploads `dist/` as a Pages
artifact) then `deploy` job (`actions/deploy-pages@v4`). Live at
**https://ronaldacedillo-coder.github.io/mbt-sales-app/**. No custom
domain, default GitHub-managed TLS cert.

**Known infra gotcha:** the GitHub Pages deploy step can get stuck
polling `deployment_in_progress` for the full 10-minute timeout and fail,
even though the build itself is fine — happened twice in one session
(Aug 2026). It is not a code or workflow bug. Fix: GitHub repo →
Settings → Pages → **Unpublish site**, then re-run the failed job (or
push again). That resets a stuck internal deployment record on GitHub's
side. Source stays set to "GitHub Actions" throughout — don't change it.

Build secrets (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) live in the
repo's GitHub Actions secrets, not in a committed `.env`.

## Supabase

**Project:** `kqcxwykhhwlodsbpbqnt` ("MBT Project Pipeline", region
ap-south-1) — shared with the sister Pipeline app. This is the only
correct project. An old, no-longer-used standalone project
(`xlmdhyejlegdcnkqevkz`) that used to cause mix-ups has since been
deleted (Aug 2026) — it can't be accidentally connected to anymore. The
same Supabase org also has an unrelated project, `mdfcxxmhvsujqlavhumn`
("MBT Polaris ERP", ap-southeast-1, created Aug 2026) — nothing to do
with this app. **Always verify the project ref before running any query
or migration** (`list_projects`), since tooling has repeatedly
auto-connected to the wrong project in this org before.

**`supabase/schema.sql` and `supabase/migrations/002-004` are stale and
do not reflect the live schema.** They predate the shared-Pipeline
migration and list tables (`profiles`, `meetings`) that no longer exist.
The real, current tables are `user_profiles`, `accounts`, `itineraries`,
`fcrs`, `mcp_archive`, plus Pipeline's own tables this app doesn't touch.
Numerous schema changes since (companion_id/companion2_id on `fcrs`, RLS
policy rewrites, the old joint-visit linking system's removal, etc.) were
applied directly via migration tool calls and were never dumped back into
`supabase/migrations/`. **Before writing any migration or relying on
"the schema," query the live database directly** (`list_tables`, inspect
`pg_policies`) rather than trusting these files. Worth fixing properly at
some point — e.g. running `supabase db dump` against the live project and
replacing these stale files — but nobody has done that yet.

**RLS is the only access-control layer** — pages/components never filter
by role/team themselves, they query normally and let policies decide
what comes back (see `fcrs_select_*` policies, keyed mostly on
`submitter_role`, plus `fcrs_select_companion` for joint-visit
visibility). When a report/query looks like it's "missing data," check
RLS and the querying user's role before assuming a data bug — this has
been the root cause more than once.

**Edge Functions:** `send-fcr-acknowledgment` (emails the customer
contact an ack link), `weekly-digest` (Fridays 3PM Manila via pg_cron —
approved FCRs per rep to NSM/Head), `monthly-digest` (1st of month —
full MCP Actual per rep). Digest functions need `GMAIL_USER` and
`GMAIL_APP_PASSWORD` set as Edge Function secrets to actually send;
without them they still run and return data, just skip sending.

## Auth & roles

Both apps share `user_profiles`. Pipeline's native role strings (`se`,
`bd`, `nsm`, `head`, `pm`, `director`, `admin`) get mapped to this app's
own `ROLES` enum in `src/utils/roles.js` — `pm`/`director`/`admin` all
collapse to `VIEWER` (read-only, both teams) here, even though they're
distinct titles in Pipeline. `sales_app_role_override` on `user_profiles`
is a Sales-app-only column (Pipeline never reads it) that can force
someone to `VIEWER` in this app specifically without touching their
Pipeline role — currently the only supported override value is
`'viewer'`.

Team split: Sales Engineer + NSM → MBT Sales; BD Engineer → Business
Development; Commercial AC Head approves BD (and can view Sales
read-only); NSM approves Sales only.

## Core domain conventions

- **Weeks are Sunday–Saturday** (`weekStartsOn: 0` everywhere — Dashboard
  Team Overview, Visitation Census). Don't introduce a Monday-start week
  anywhere without a very deliberate reason.
- **Date-only strings must go through `date-fns/parseISO`**, never
  `new Date('yyyy-MM-dd')` — the latter parses as UTC midnight and can
  silently shift a day in negative-UTC-offset browsers. All `visit_date`/
  date-column values from Supabase are plain `yyyy-MM-dd` strings.
- **Joint visits** are `companion_id` / `companion2_id` on `fcrs` (up to
  two accompanying reps, any team, dropdown-selected by the filer) — this
  replaced an older auto-linking "joint FCR" system that was fully torn
  out in Aug 2026 (don't resurrect `joint_fcr_id` patterns from old
  commits before `f4380cc`).
- **Acknowledgment flow**: FCR → emailed link with a token → customer
  contact confirms on a public page (`AcknowledgeFCR.jsx`, no login) →
  `ack_status` flips to `acknowledged`. `attendee_name` is required
  before that email can even be sent (a real bug was fixed here — see
  commit `d722850` — don't let that regress).
- **Export/report code style**: one `buildXSheet()` function per tab,
  plain computed values (not live formulas) since everything is
  regenerated fresh from the DB on every click — see
  `src/lib/excelExport.js` and `src/lib/visitationCensusExcel.js` as the
  reference pattern for any new styled Excel export (xlsx-js-style,
  per-cell style objects, zebra striping, a "How to read this report"
  notes block).

## Repo housekeeping worth knowing about

- Root has a pile of scratch artifacts from past debugging sessions:
  `dist-*` / `dist-verify*` / `dist-checkpoint*` folders, `test-export*.mjs`
  files, a couple of one-off `.xlsx`/`.pdf`/`.docx` exports, and email
  draft `.md` files. None of these are referenced by the app or build —
  safe to delete, just hasn't been done. `dist/` itself is gitignored and
  regenerated by every build.
- `plans/001`–`009` are past animation/motion polish plans (modal
  transitions, reduced-motion support, toast/dialog swaps, etc.) —
  historical record of completed work, not a live backlog.
- `docs/` holds user-facing docs (Quick Guide, Process Map, User Manual)
  that are NOT auto-generated from the app — if UI/workflow changes
  materially, these go stale silently and nobody currently re-generates
  them as part of a change.
- `.env.admin` holds a Supabase **service role key** for admin scripts —
  never import this in client code, never commit real values (the
  checked-in `.env`/`.env.admin` are the developer's local files, not
  examples — `.env.admin.example` is the sanitized template).

## Recent history (most recent first, as of this handoff)

1. Grouped MBT Sales / BD Team members together (not interleaved) in the
   Visitation Census report.
2. Fixed the Visitation Census silently truncating a week's data when the
   "From" date picker wasn't Sunday-aligned.
3. Added the Visitation Census export to Export Center.
4. Replaced the old auto-linking joint-FCR system with the
   companion_id/companion2_id dropdown design (up to two companions).
5. Fixed the customer acknowledgment page's Confirm button being silently
   unclickable when `attendee_name` was missing.
6. Scoped Dashboard Team Overview's FCR counts to the current Sun–Sat
   week (MCP Plan/Actual stayed monthly).

Full detail on any of these is in `git log` — commit messages in this
repo are written to be self-explanatory (rationale included, not just
"what changed").

## Working style this project expects

Commit messages and code comments here consistently explain *why*, not
just *what* — match that. Prefer small, verifiable changes (there's a
`npx vite build` sanity check habit before every push). RLS-driven
scoping means a "the report shows wrong/missing data" bug is more often a
policy or role issue than app logic — check the database before
rewriting client code.

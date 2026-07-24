# Development Setup

Get the SenseGrid OD Surveyer platform running locally. **Fast path (dashboard only): ~10 minutes.**

The repo is a pnpm + Turborepo monorepo:

```
apps/
  dashboard/       Supervisor console  (Next.js 15)      → http://localhost:3000
  backend/         API                 (NestJS 11)       → http://localhost:3333
  surveyor-app/    Field app           (Expo / RN)       → Metro on :8081
packages/
  ui  domain  contracts  shared  config
```

> **Only the dashboard is needed to run and review the console.** It makes no
> backend calls yet, so you can skip the backend and surveyor app unless you're
> working on them.

---

## 1. Required software

| Tool | Version | Check | Install |
|------|---------|-------|---------|
| **Node.js** | `20.11.0` (see `.nvmrc`); `>=20.11.0` | `node -v` | [nodejs.org](https://nodejs.org) or `nvm install` (reads `.nvmrc`) |
| **pnpm** | `9.15.0` (`>=9`) | `pnpm -v` | `corepack enable` (recommended — pins the exact version) or `npm i -g pnpm@9` |
| **Git** | any recent | `git --version` | [git-scm.com](https://git-scm.com) |

`corepack enable` is the cleanest install: Node ships Corepack, and it reads the
`packageManager` field in `package.json` to use exactly `pnpm@9.15.0`.

> Only for the **surveyor app**: install the **Expo Go** app on your phone, or an
> Android/iOS emulator. Not needed for the dashboard or backend.

---

## 2. Create a Supabase project

Auth is required — the dashboard's middleware runs on every route and refuses to
boot without Supabase keys. The quickest option (no Docker needed):

1. Go to **[supabase.com](https://supabase.com)** → **New project**. Wait for it
   to finish provisioning (~2 min).
2. Open **Project Settings → API** and keep these two values handy:
   - **Project URL**
   - **Project API keys → `anon` `public`**
3. Create a login for yourself: **Authentication → Users → Add user** →
   enter an email + password → **tick “Auto Confirm User”** (otherwise sign-in
   fails with *“Email not confirmed”*). Example: `supervisor@sensegrid.test`.

> There are **no seeded accounts** — you must create this user yourself.

<details>
<summary>Alternative: fully-local Supabase (needs Docker)</summary>

Install **Docker Desktop**, then from the repo root:

```bash
npx supabase start           # prints the local API URL + anon key
```

Use the printed API URL (`http://localhost:54321`) and anon key, and create a
user in Studio at `http://localhost:54323` (Authentication → Add user →
auto-confirm).
</details>

---

## 3. Copy the environment files

From the repo root:

```bash
# Dashboard (required)
cp apps/dashboard/.env.local.example apps/dashboard/.env.local

# Backend (only if you run it)
cp apps/backend/.env.example apps/backend/.env

# Surveyor app (only if you run it)
cp apps/surveyor-app/.env.example apps/surveyor-app/.env
```

These files are git-ignored, so your real keys never get committed.

---

## 4. Paste your keys

Open **`apps/dashboard/.env.local`** and paste the two values from step 2:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-PUBLIC-KEY
```

That's all the dashboard needs. (Backend/surveyor env vars are documented inline
in their own `.env` files and are only needed if you run those apps.)

---

## 5. Install dependencies

One install at the repo root wires up the whole workspace:

```bash
pnpm install
```

Then build the shared libraries once (so `@sensegrid/domain`, `contracts`, and
`shared` have their `dist/` output that the apps import):

```bash
pnpm build          # Turborepo builds packages in dependency order
```

> You can skip `pnpm build` if `packages/*/dist` already exist, but running it
> once avoids “Cannot find module `@sensegrid/…`” on first run.

---

## 6. Run the dashboard

```bash
pnpm --filter @sensegrid/dashboard dev
```

- Open **http://localhost:3000** → you'll be redirected to `/login`.
- Sign in with the user you created in step 2 → you land on `/`.

### The app shell

The console shell (sidebar, topbar, breadcrumbs, ⌘K search, mobile drawer)
renders around every page in the `(console)` route group. After signing in you
land on the **Dashboard home at `/`**. Pages are migrated in order (Dashboard →
Projects → Reports → Imports → Settings); nav links to routes not yet migrated
will 404 until their page lands — that's expected mid-migration.

### Optional: Storybook (design-system components in isolation)

```bash
pnpm --filter @sensegrid/ui storybook      # http://localhost:6006
```

---

## 7. Run the backend (optional — not needed for the dashboard)

```bash
pnpm --filter @sensegrid/backend dev
```

- API: **http://localhost:3333**
- OpenAPI docs: **http://localhost:3333/api/docs**
- Health check: **http://localhost:3333/api/health**

`PORT` (default `3333`) is the only active variable; the Supabase server keys in
`apps/backend/.env` are reserved for a later phase and unused today.

---

## 8. Run the surveyor app (optional — not needed for the dashboard)

Fill in `apps/surveyor-app/.env` first (all three `EXPO_PUBLIC_*` vars are
required — the app throws at startup if any is missing). Point
`EXPO_PUBLIC_API_URL` at the backend (**port 3333**), minding the emulator quirk:

- Android emulator: `http://10.0.2.2:3333`
- iOS simulator: `http://localhost:3333`
- Physical device (Expo Go): `http://<your-LAN-IP>:3333`

Then:

```bash
pnpm --filter @sensegrid/surveyor-app dev            # Expo dev server (Metro :8081)
# press a = Android, i = iOS, or scan the QR code with Expo Go
```

> Expo **inlines** `EXPO_PUBLIC_*` values and caches them. After changing
> `.env`, restart with `pnpm --filter @sensegrid/surveyor-app dev --clear`.

---

## 9. Common errors

| Symptom | Cause | Fix |
|---|---|---|
| `Error: Supabase is not configured…` | `.env.local` missing/empty, or dev server started before you filled it | Fill `apps/dashboard/.env.local`, then **restart** `dev` (env is read at boot) |
| Login: *“That email and password combination is not recognised”* | User doesn't exist / wrong password | Create the user in Supabase → Auth → Users |
| Login: *“Email not confirmed”* | User wasn't auto-confirmed | Re-add the user with **Auto Confirm User** ticked, or confirm them in the dashboard |
| `Cannot find module '@sensegrid/domain'` (or `contracts`/`shared`) | Shared libs not built | Run `pnpm build` once at the repo root |
| Sidebar/breadcrumbs/⌘K don't appear | You're on `/login` (public, no shell) or a not-yet-migrated route (404) | Sign in and open **`/`** (Dashboard home) |
| `Port 3000 is already in use` | Another process on the port | Stop it, or run `pnpm --filter @sensegrid/dashboard dev -- -p 3001` |
| `pnpm: command not found` / wrong version | pnpm not installed / mismatched | `corepack enable` (uses the pinned `pnpm@9.15.0`) |
| Wrong Node version errors | Node < 20.11 | `nvm install && nvm use` (reads `.nvmrc`) |
| Build warning: `postcss-import: @import must precede…` | Pre-existing note in `globals.css` | Benign — safe to ignore; does not affect output |
| Surveyor app: network request fails on Android | `localhost` points at the emulator, not your machine | Use `http://10.0.2.2:3333` and restart with `--clear` |

---

## 10. Troubleshooting

- **Env changes not taking effect** — Next.js and Expo read env at startup.
  Stop the dev server and start it again (Expo: add `--clear`).
- **Stuck redirect loop to `/login`** — the session cookie isn't sticking.
  Confirm the URL/anon key are from the *same* Supabase project, and that your
  browser isn't blocking cookies for `localhost`.
- **Clean reinstall** — from the repo root:
  ```bash
  pnpm clean          # removes build outputs + node_modules
  pnpm install
  pnpm build
  ```
- **Verify the toolchain end-to-end** without a browser:
  ```bash
  pnpm typecheck && pnpm lint && pnpm test
  ```
- **Check the production build** of the dashboard:
  ```bash
  pnpm --filter @sensegrid/dashboard build
  ```
- **Nothing calls the backend from the dashboard yet.** If you see the dashboard
  hitting `:3333`, that's unexpected for the current phase — check what you're
  running. API integration arrives in a later phase.

---

### TL;DR (dashboard, from a fresh clone)

```bash
corepack enable
pnpm install
pnpm build
cp apps/dashboard/.env.local.example apps/dashboard/.env.local   # paste 2 Supabase keys
pnpm --filter @sensegrid/dashboard dev                            # http://localhost:3000
# sign in with the Supabase user you created → land on the Dashboard at /
```

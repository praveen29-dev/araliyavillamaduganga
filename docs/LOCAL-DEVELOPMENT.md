# Local development with Supabase

Run Supabase (Postgres, Studio, API) locally so you don't need the cloud and avoid port/firewall issues.

## Requirements

- **Docker Desktop** (or another Docker-compatible engine) installed and running.
- **Node.js** (already used for this project).

## One-time setup

1. **Install dependencies** (includes Supabase CLI):

   ```bash
   npm install
   ```

2. **Create local env** (so the app connects to the local DB):

   ```bash
   cp .env.local.example .env.local
   ```

   No need to edit `.env.local` unless you want to change the default local DB URL.

## Daily workflow

1. **Start Supabase** (Postgres on port 54322, Studio on 54323):

   ```bash
   npm run supabase:start
   ```

   First run may take a few minutes while images download.

2. **Apply database schema** (creates tables in the local Postgres):

   Open **Supabase Studio** ([http://localhost:54323](http://localhost:54323)), go to **SQL Editor**, and run the SQL files **in order**:

   - `db/migrations/001_init_users.sql`
   - `db/migrations/002_add_tours.sql`

   Alternatively, if you have `psql` installed:

   ```bash
   psql "$env:DATABASE_URL" -f db/migrations/001_init_users.sql
   psql "$env:DATABASE_URL" -f db/migrations/002_add_tours.sql
   ```

   On PowerShell after loading `.env.local`, `$env:DATABASE_URL` must match `postgresql://postgres:postgres@localhost:54322/postgres`.

3. **Seed admin user** (optional):

   ```bash
   npm run db:seed
   ```

4. **Start the Next.js app**:

   ```bash
   npm run dev
   ```

5. **When you're done**, stop Supabase:

   ```bash
   npm run supabase:stop
   ```

## Useful URLs (when Supabase is running)

| Service | URL |
|---------|-----|
| Your app | http://localhost:3000 |
| Supabase Studio | http://localhost:54323 |
| Supabase API | http://localhost:54321 |

- **Studio**: open tables, run SQL, inspect data.

## Env precedence

- **Local:** `.env.local` overrides `.env` for variables you set there (e.g. local Supabase URLs).
- **Production:** Use `.env` (or your host's env) with your hosted Postgres / Supabase URLs.

## Troubleshooting

- **Docker not running**  
  Start Docker Desktop (or your Docker engine) and run `npm run supabase:start` again.

- **Can't reach database**  
  Ensure Supabase is running (`npm run supabase:status`) and `DATABASE_URL` in `.env.local` is `postgresql://postgres:postgres@localhost:54322/postgres`.

- **Port already in use**  
  Change ports in `supabase/config.toml` (e.g. `[db] port = 54322`) or stop the process using that port.

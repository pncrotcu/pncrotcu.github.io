# PNC ROTC Portal (Supabase + GitHub Pages)

The PNC ROTC portal, running outside Google Apps Script.

- **Web page**: GitHub Pages (`web/`, built from `src/Index.html`).
- **Server**: Supabase Edge Function `api` (`supabase/functions/api/`). It runs the same PNC `Code.gs` (from `src/Code.gs`) on a small compatibility layer (`gas.js`, `runtime.js`), so every PNC rule stays the same.
- **Data**: Supabase Postgres. Each tab of the old Google Sheet is a row in `gs_sheet` with its rows in `gs_rows`. Files are in Storage (`portal-files`).
- **Download data**: `data.html` (the Admins only) downloads any tab, or all tabs, as Excel.
- **Scheduled jobs**: `.github/workflows/cron.yml` (every 15 minutes: hourly notices and the mail queue, nightly backup; also keeps the free Supabase project awake).
- **Copy data from the old portal**: `tools/ExportToSupabase.gs` (run in the old PNC Apps Script project).

## Updating the portal
1. Change `src/Code.gs` or `src/Index.html` (keep the `PAGES_URL`, `apiUrl_`, `API_URL` and `gasRun` lines).
2. Run `node tools/build.mjs`, then push to `main`. GitHub Actions deploys everything (`.github/workflows/deploy.yml`). The result is written to the `deploy-status` branch.

## Secrets (GitHub > Settings > Secrets and variables > Actions)
- `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_ID`, `SUPABASE_DB_PASSWORD` (required)
- `GMAIL_USER`, `GMAIL_APP_PASSWORD` (for emails; a Gmail App Password)

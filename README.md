# ColdVault

Cold-storage practice dashboard for customers, chambers, bookings, stock intake, partial releases, billing, and payments.

## Run on your computer

1. Install Node.js **22.13 or newer**.
2. Extract the ZIP and open the folder containing `package.json` in VS Code.
3. Run:

   ```bash
   npm ci
   npm run dev
   ```

4. Open http://localhost:3000 and click **Create practice account**. Enter an email and choose a password with at least eight characters. You can then sign in at `/admin`. Registration does not send an email verification message. Each account receives a separate workspace seeded with sample records.

No database key or setup command is needed to try the app locally. SQLite saves accounts, workspaces, and sessions in `.storage/coldvault.sqlite`.

## Set up the owner

Run this once from the project folder, replacing the example with your email:

```bash
npm run setup:owner -- your-email@example.com
```

Save the generated owner password somewhere private. The command stores the email and password hash in `.env.local`. Restart the server, then click **Owner login** in the landing-page footer or open `/owner`. Use the configured email and generated password. The owner dashboard lists registered practice admins and lets you disable or re-enable access. Disabling an account also invalidates its existing sessions. If you register a practice account before configuring the owner, use a different email for the owner.

## Optional Supabase storage

1. Create a Supabase project for practice and run `supabase/0002_practice_accounts.sql` in its SQL Editor.
2. Add these to `.env.local` on your computer, or to the server environment on your host:

   ```dotenv
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_your_key
   ```

3. Restart the server. Register practice accounts in the selected storage backend.

Each developer uses their own project key. A Supabase secret key stays in `.env.local` or your host's secret settings because it can access all practice records. GitHub contains `.env.example` with placeholders. SQLite practice accounts stay local when you switch to Supabase. Supabase stores new practice accounts and their workspace data in `coldvault_practice_accounts`. The earlier `coldvault_workspace` table used by the live ChatGPT Site is separate. Browser sessions are still stored in SQLite.

## Deploy on Render

1. Push the extracted project source to GitHub. Keep `.env.local`, `.storage`, and `node_modules` out of the repository.
2. Create a **Node Web Service** on Render and connect the repo.
3. Set the build command to `npm ci && npm run build` and the start command to `npm start -- --hostname 0.0.0.0`. Set `NODE_VERSION` to `22.22.0` or a newer supported version.
4. For owner access, copy `COLDVAULT_OWNER_EMAIL` and `COLDVAULT_OWNER_PASSWORD_HASH` from your private `.env.local` into Render's environment settings. Add the two Supabase settings there if you want durable accounts and practice workspaces across restarts.
5. Share the deployed landing-page URL. Visitors click **Create practice account** and choose their own credentials.

Without Supabase or a persistent disk, Render restarts can erase SQLite records. Sessions are local to the server, so a restart without persistent storage can require users to sign in again even when their accounts and workspaces are saved in Supabase. This package is separate from the existing hosted ChatGPT Site.

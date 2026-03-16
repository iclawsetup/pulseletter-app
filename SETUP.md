# Pulseletter Setup

## 1. Install dependencies
```bash
npm install
```

## 2. Create local environment file
```bash
cp .env.example .env.local
```

### Option A: Run the full local mock mode first
Keep this line enabled in `.env.local`:
- `NEXT_PUBLIC_DEMO_MODE=true`

Then just run:
```bash
npm run dev
```

Demo entry points:
- `/`
- `/login`
- `/dashboard`
- `/c/maya-strength`

This mode gives you a mocked creator account, seeded subscribers, seeded issues, and simulated form saves without Supabase or Resend.

### Option B: Switch to the real backend later
Set:
- `NEXT_PUBLIC_DEMO_MODE=false`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`

Optional for the future email send path:
- `RESEND_API_KEY`
- `RESEND_AUDIENCE_ID`
- `RESEND_FROM_EMAIL`

## 3. Configure Supabase
1. Create a new Supabase project.
2. Open the SQL editor and run [supabase/schema.sql](/home/luiz/.openclaw/workspace/pulseletter-app/supabase/schema.sql).
3. In Supabase Auth settings:
   - Site URL: `http://localhost:3000`
   - Redirect URL: `http://localhost:3000/auth/confirm`

## 4. Start the app
```bash
npm run dev
```

## 5. Bootstrap a creator workspace (real mode)
1. Open `/login`.
2. Request a magic link.
3. Complete sign-in from the email.
4. The auth trigger creates a `creator_profiles` record with a generated `public_slug`.
5. Share `/c/<public_slug>` to collect subscribers into that creator dashboard.

## 6. Production notes
- Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only.
- Public creator signup pages depend on the service role key because anonymous visitors cannot bypass RLS.
- `lib/email/provider.ts` is intentionally vendor-abstracted so you can swap in real Resend sends later.

# Pulseletter

Pulseletter is now a real Next.js App Router micro SaaS baseline for fitness influencers starting newsletters. It includes a public landing page, Supabase authentication, persistent subscribers and newsletter issues, and a minimal authenticated dashboard.

## Stack
- Next.js App Router
- TypeScript
- Supabase Auth + Postgres
- Server Actions
- Plain CSS with a mobile-first layout

## Features
- Creator-focused landing page and creator-specific public signup pages at `/c/[public_slug]`
- Email/passwordless authentication through Supabase magic links
- Authenticated dashboard for subscriber management and issue drafting
- Real persistence for subscribers and newsletter issues
- Row-level security policies scoped to each authenticated creator
- Email provider abstraction with a Resend-ready adapter stub

## Local setup
Detailed bootstrap instructions are in [SETUP.md](/home/luiz/.openclaw/workspace/pulseletter-app/SETUP.md).

1. Install dependencies:
```bash
npm install
```
2. Copy the environment template:
```bash
cp .env.example .env.local
```
3. Create a Supabase project and run the SQL in [supabase/schema.sql](/home/luiz/.openclaw/workspace/pulseletter-app/supabase/schema.sql).
4. In Supabase Auth, set the site URL to `http://localhost:3000` and add `http://localhost:3000/auth/confirm` as a redirect URL.
5. Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
6. The first time a user signs in, the SQL trigger will create a `creator_profiles` row with a `public_slug`.
7. Share `/c/<public_slug>` to capture subscribers into that creator workspace.
5. Optionally set `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` for future provider wiring.
6. Start the app:
```bash
npm run dev
```

## Build
```bash
npm run build
```

## Notes
- The app builds without live Supabase credentials, but auth and persistence require valid env vars.
- Newsletter delivery is intentionally abstracted behind `lib/email`; the current implementation is prepared for Resend but does not send production email yet.

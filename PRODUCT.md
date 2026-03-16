# Pulseletter Product Scope

## Product Vision
Pulseletter is a micro SaaS for fitness influencers who want to own their audience by turning social followers into newsletter subscribers. The current codebase now covers a real MVP foundation instead of a static prototype.

## Target User
- Primary user: solo fitness creators, coaches, and wellness influencers with an existing social audience and no real newsletter workflow.
- Secondary user: small creator teams managing a coach or creator brand.
- User goals:
  - capture leads from social traffic
  - send simple, high-quality newsletter issues
  - track subscriber growth and engagement at a glance
  - package a lead magnet such as a workout split, challenge, or meal guide

## Current MVP Scope
- Next.js App Router marketing site with a clear CTA to sign in.
- Supabase Auth with magic-link login.
- Authenticated creator dashboard with persistent subscribers and newsletter issues.
- Public creator signup pages keyed by `public_slug`.
- Row-level security for creator-owned data.
- Email provider abstraction prepared for Resend integration.

## Key Features
1. Creator-focused landing page
   - communicates the product in under one scroll
   - frames newsletter growth as a creator business asset
2. Audience dashboard
   - persistent subscriber storage with source and notes
   - authenticated access per creator
3. Newsletter issue composer
   - persistent draft and published issue storage
   - ready to connect to a real email send workflow
4. Creator public signup page
   - capture subscribers through a shareable `/c/[public_slug]` URL
5. Provider abstraction
   - sending layer prepared for Resend without coupling UI code to one vendor

## Non-Goals
- No billing yet.
- No automation builder, segmentation engine, or template marketplace yet.
- No team permissions or advanced CRM functionality.
- No mobile app.

## Recommended Next Milestones
1. Add issue editing, deletion, and explicit send workflows.
2. Connect newsletter delivery through Resend or another provider.
3. Add subscriber import, CSV export, and embedded capture forms.
4. Add creator analytics for acquisition funnel and issue-level performance.
5. Introduce billing and plan limits.

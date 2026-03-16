import Link from "next/link";

import { hasSupabaseEnv, hasServiceRoleEnv, isDemoMode } from "@/lib/env";

export default function HomePage() {
  const isConfigured = hasSupabaseEnv() && hasServiceRoleEnv();
  const demoMode = isDemoMode();

  return (
    <main className="shell">
      <section className="hero panel">
        <div className="hero-copy">
          <span className="eyebrow">Newsletter OS for fitness creators</span>
          <div>
            <h1>Own your list before the algorithm cuts your reach.</h1>
            <p>
              Pulseletter gives fitness influencers a clean way to collect subscribers,
              draft issues, and manage newsletter momentum from a single dashboard.
            </p>
          </div>
          <div className="actions">
            <Link href="/login" className="button">
              {demoMode ? "Launch demo dashboard" : "Launch your dashboard"}
            </Link>
            <a href="#capture" className="button-ghost">
              Preview subscriber capture
            </a>
          </div>
          {demoMode ? (
            <div className="success">Demo mode enabled: no external keys required for a full mocked workflow review.</div>
          ) : null}
          <div className="feature-grid">
            <div className="hero-card">
              <strong>Persistent audience</strong>
              <p>{demoMode ? "Seeded demo subscribers and issues let you review the workflow instantly." : "Subscribers and issues live in Supabase, not in mock JSON."}</p>
            </div>
            <div className="hero-card">
              <strong>Lean creator workflow</strong>
              <p>Capture leads, write weekly emails, and stay mobile-first.</p>
            </div>
          </div>
        </div>
        <div className="stack">
          <div className="hero-card">
            <span className="eyebrow">Today</span>
            <strong>Start with one CTA</strong>
            <p>Turn your link-in-bio traffic into an owned subscriber list with a simple opt-in flow.</p>
          </div>
          <div className="hero-card">
            <span className="eyebrow">Workflow</span>
            <strong>Capture. Draft. Publish.</strong>
            <p>Set up a lead magnet, grow your list, and keep issues consistent without enterprise tooling.</p>
          </div>
        </div>
      </section>

      <section id="features" className="panel section">
        <span className="eyebrow">What’s included</span>
        <h2>Minimal surface area, real product foundations.</h2>
        <div className="feature-grid">
          <article className="card">
            <h3>{demoMode ? "Demo auth flow" : "Supabase auth"}</h3>
            <p>{demoMode ? "Jump into a mocked creator workspace locally, then swap to Supabase when ready." : "Magic-link sign-in with middleware-backed sessions and creator-scoped access."}</p>
          </article>
          <article className="card">
            <h3>Subscriber persistence</h3>
            <p>Store names, emails, source labels, and acquisition notes in Postgres with RLS.</p>
          </article>
          <article className="card">
            <h3>Issue drafting</h3>
            <p>Draft and track newsletter issues with persistent status and send timestamps.</p>
          </article>
        </div>
      </section>

      <section className="panel section">
        <span className="eyebrow">Built for link-in-bio traffic</span>
        <h2>Mobile-first from the landing page through the dashboard.</h2>
        <div className="metrics-grid">
          <div className="metric-card">
            <span>Capture flow</span>
            <strong>1 form</strong>
            <p>No CMS or funnel builder required to start collecting subscribers.</p>
          </div>
          <div className="metric-card">
            <span>Issue rhythm</span>
            <strong>Weekly</strong>
            <p>Draft simple issues and keep your audience warm with a repeatable cadence.</p>
          </div>
          <div className="metric-card">
            <span>Provider ready</span>
            <strong>Resend</strong>
            <p>Email transport is abstracted so you can wire real sends without rewriting the app surface.</p>
          </div>
        </div>
      </section>

      <section id="capture" className="panel section">
        <span className="eyebrow">Public opt-in</span>
        <h2>Each creator gets a public signup page.</h2>
        <p>
          Pulseletter creates a creator-scoped capture URL at `/c/[public_slug]`. Share that page in a bio,
          on a challenge funnel, or anywhere you need a clean mobile-first subscriber form.
        </p>
        {!isConfigured && !demoMode ? (
          <div className="warning">
            Add the Supabase anon and service role keys from `.env.example` to enable creator signup pages and real public subscriber capture.
          </div>
        ) : null}
        <div className="card">
          <h3>Example creator flow</h3>
          <p>
            1. Creator signs in with Supabase.
            <br />
            2. Pulseletter provisions a profile and public slug.
            <br />
            3. Subscribers join through `/c/[slug]` and land directly in the creator dashboard.
          </p>
          <Link href={demoMode ? "/c/maya-strength" : "/login"} className="button">
            {demoMode ? "Open demo signup page" : "Create a creator workspace"}
          </Link>
        </div>
      </section>

      <p className="footer-note">
        {demoMode
          ? "Pulseletter is running in local demo mode so you can test the workflow before wiring Supabase."
          : "Pulseletter is a clean baseline for a micro SaaS, not a mockup. Configure Supabase and extend from there."}
      </p>
    </main>
  );
}

import { redirect } from "next/navigation";

import {
  addDashboardSubscriberAction,
  createIssueAction,
  signOutAction,
} from "@/lib/actions";
import { hasSupabaseEnv, isDemoMode } from "@/lib/env";
import { MOCK_PROFILE } from "@/lib/mock-data";
import {
  getDashboardMetrics,
  getIssuesForUser,
  getSubscribersForUser,
  getUserProfile,
} from "@/lib/queries";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ demoSaved?: string }>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const demoMode = isDemoMode();
  const supabase = await createServerSupabaseClient();

  if (!demoMode && (!hasSupabaseEnv() || !supabase)) {
    return (
      <main className="shell">
        <section className="panel dashboard-hero">
          <span className="eyebrow">Setup required</span>
          <h1>Connect Supabase to unlock the dashboard.</h1>
          <p>
            The dashboard code is implemented, but this environment is missing Supabase credentials. Add the values from
            `.env.example`, run the SQL schema, and sign in again.
          </p>
        </section>
      </main>
    );
  }

  const user = demoMode
    ? { id: MOCK_PROFILE.id }
    : (await supabase!.auth.getUser()).data.user;

  if (!user) {
    redirect("/login");
  }

  const [profile, metrics, subscribers, issues] = await Promise.all([
    getUserProfile(user.id),
    getDashboardMetrics(user.id),
    getSubscribersForUser(user.id),
    getIssuesForUser(user.id),
  ]);

  return (
    <main className="shell">
      <section className="panel dashboard-hero">
        <span className="eyebrow">Dashboard</span>
        <h1>{profile?.display_name ?? "Creator"} Studio</h1>
        <p>
          Manage your audience, capture new leads, and keep your next newsletter issue moving without leaving the same screen.
        </p>
        {demoMode ? (
          <div className="success">
            Demo mode is active. Forms simulate saves so you can review the workflow without Supabase keys.
          </div>
        ) : null}
        {resolvedSearchParams.demoSaved ? (
          <div className="success">Demo action complete: {resolvedSearchParams.demoSaved} saved.</div>
        ) : null}
        {profile?.public_slug ? (
          <div className="card">
            <strong>Public signup page</strong>
            <p className="meta">Share `/c/{profile.public_slug}` to collect subscribers into this workspace.</p>
          </div>
        ) : null}
        <form action={signOutAction}>
          <button className="button-ghost" type="submit">
            Sign out
          </button>
        </form>
      </section>

      <section className="metrics-grid">
        <article className="metric-card">
          <span>Subscribers</span>
          <strong>{metrics.subscriberCount}</strong>
          <p>Total active leads inside your workspace.</p>
        </article>
        <article className="metric-card">
          <span>Draft issues</span>
          <strong>{metrics.draftIssueCount}</strong>
          <p>Issues waiting for review or sending.</p>
        </article>
        <article className="metric-card">
          <span>Published issues</span>
          <strong>{metrics.publishedIssueCount}</strong>
          <p>Issues already marked as sent or published.</p>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel section">
          <span className="eyebrow">Subscribers</span>
          <h2>Add and review your audience.</h2>
          <form action={addDashboardSubscriberAction}>
            <div className="form-grid">
              <label>
                Name
                <input name="name" placeholder="Taylor Wells" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="taylor@example.com" required />
              </label>
            </div>
            <div className="form-grid">
              <label>
                Source
                <input name="source" placeholder="TikTok CTA" required />
              </label>
              <label>
                Notes
                <input name="notes" placeholder="Downloaded the workout split" />
              </label>
            </div>
            <button className="button" type="submit">
              Save subscriber
            </button>
          </form>
          <div className="list-grid">
            {subscribers.length === 0 ? (
              <div className="list-item">
                <strong>No subscribers yet.</strong>
                <p>Use the form above or the public opt-in page to seed your first audience members.</p>
              </div>
            ) : (
              subscribers.map((subscriber) => (
                <div className="list-item" key={subscriber.id}>
                  <strong>{subscriber.name}</strong>
                  <p>{subscriber.email}</p>
                  <div className="status-row">
                    <span className="badge">{subscriber.source}</span>
                    {subscriber.notes ? <span className="badge badge-muted">{subscriber.notes}</span> : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </article>

        <article className="panel section">
          <span className="eyebrow">Issues</span>
          <h2>Draft your next send.</h2>
          <form action={createIssueAction}>
            <label>
              Subject
              <input name="subject" placeholder="3 shifts to train harder this week" required />
            </label>
            <label>
              Preview text
              <input name="previewText" placeholder="A tighter weekly reset for your subscribers" />
            </label>
            <label>
              Body
              <textarea
                name="body"
                placeholder="Write the issue body, lead magnet CTA, or coaching pitch."
                required
              />
            </label>
            <label>
              Status
              <select name="status" defaultValue="draft">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
            <button className="button" type="submit">
              Save issue
            </button>
          </form>
        </article>
      </section>

      <section className="panel section">
        <span className="eyebrow">Saved issues</span>
        <h2>What’s already in your queue.</h2>
        <div className="issue-grid">
          {issues.length === 0 ? (
            <div className="issue-card">
              <strong>No issues created yet.</strong>
              <p>Draft your first issue above. Everything here persists in Supabase for the signed-in creator.</p>
            </div>
          ) : (
            issues.map((issue) => (
              <article className="issue-card" key={issue.id}>
                <div className="status-row">
                  <span className="badge">{issue.status}</span>
                  <span className="badge badge-muted">
                    {new Date(issue.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h3>{issue.subject}</h3>
                <p>{issue.preview_text || issue.body.slice(0, 140)}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

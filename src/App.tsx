import { useMemo, useState } from "react";

type Subscriber = {
  name: string;
  email: string;
  source: string;
  tag: string;
  status: "active" | "new" | "vip";
};

const subscribers: Subscriber[] = [
  {
    name: "Maya Rivera",
    email: "maya@fitflow.co",
    source: "Instagram bio",
    tag: "Challenge leads",
    status: "vip",
  },
  {
    name: "Jordan Lee",
    email: "jordan@liftnotes.com",
    source: "Free macro guide",
    tag: "Nutrition",
    status: "new",
  },
  {
    name: "Ava Brooks",
    email: "ava@trainweekly.com",
    source: "TikTok CTA",
    tag: "Hypertrophy",
    status: "active",
  },
  {
    name: "Chris Park",
    email: "chris@strongdaily.io",
    source: "Podcast mention",
    tag: "Coaching",
    status: "active",
  },
];

const metrics = [
  { label: "Subscribers", value: "2,480", delta: "+14% this month" },
  { label: "Open rate", value: "48.2%", delta: "+6.1% vs last issue" },
  { label: "CTR", value: "9.4%", delta: "Workout guide converting" },
  { label: "Lead magnet CVR", value: "31%", delta: "Top source: Instagram" },
];

const issueIdeas = [
  "3 habits keeping your clients inconsistent",
  "The weekly training split I actually recommend",
  "What to send after a 7-day challenge opt-in",
];

export default function App() {
  const [view, setView] = useState<"landing" | "dashboard">("landing");
  const [subject, setSubject] = useState("Your weekly strength reset");
  const [body, setBody] = useState(
    "Hey team — this week we're focusing on consistency over intensity. Here are 3 simple adjustments you can make today to train better, recover better, and actually stick with it."
  );
  const previewText = useMemo(() => body.slice(0, 180), [body]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => setView("landing")}>Pulseletter</button>
        <nav>
          <button className="nav-link" onClick={() => setView("landing")}>Product</button>
          <button className="nav-link" onClick={() => setView("dashboard")}>Dashboard demo</button>
        </nav>
      </header>

      {view === "landing" ? (
        <main className="landing-page">
          <section className="hero panel">
            <div className="hero-copy">
              <span className="eyebrow">Micro SaaS for fitness creators</span>
              <h1>Own your audience before the algorithm eats your reach.</h1>
              <p>
                Pulseletter helps fitness influencers launch a newsletter, capture leads,
                and understand what content actually drives trust, clicks, and conversions.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => setView("dashboard")}>Open MVP demo</button>
                <a className="btn btn-secondary" href="#pricing">View pricing</a>
              </div>
              <div className="hero-stats">
                <div><strong>10 min</strong><span>to launch your first issue</span></div>
                <div><strong>31%</strong><span>lead magnet conversion rate</span></div>
                <div><strong>1 place</strong><span>for subscribers, issues, analytics</span></div>
              </div>
            </div>
            <div className="hero-card">
              <div className="mini-card">
                <span>Next send</span>
                <strong>Monday • 7:00 AM</strong>
              </div>
              <div className="mini-card accent-card">
                <span>Top lead magnet</span>
                <strong>5-Day Shred Kickstart</strong>
              </div>
              <div className="mini-card">
                <span>List growth</span>
                <strong>+302 this month</strong>
              </div>
            </div>
          </section>

          <section className="logo-strip panel">
            <span>Built for creators growing through</span>
            <div className="logo-row">
              <div>Instagram</div>
              <div>TikTok</div>
              <div>YouTube</div>
              <div>Coaching funnels</div>
            </div>
          </section>

          <section className="feature-grid">
            <article className="panel feature-card">
              <span className="feature-index">01</span>
              <h3>Mobile-first lead capture</h3>
              <p>Pages designed for link-in-bio traffic, challenge launches, and coaching opt-ins.</p>
            </article>
            <article className="panel feature-card">
              <span className="feature-index">02</span>
              <h3>Simple issue composer</h3>
              <p>Write a weekly email, tease products, and keep your list warm without a bloated toolset.</p>
            </article>
            <article className="panel feature-card">
              <span className="feature-index">03</span>
              <h3>Creator-friendly analytics</h3>
              <p>See subscriber growth, top channels, and issue performance without needing a data team.</p>
            </article>
          </section>

          <section className="workflow panel">
            <div className="section-heading">
              <span className="eyebrow">How the MVP works</span>
              <h2>Launch in one afternoon, not one quarter.</h2>
            </div>
            <div className="steps">
              <div><strong>1</strong><p>Set up your lead magnet page for workout guides, challenges, or coaching waitlists.</p></div>
              <div><strong>2</strong><p>Grow your list from your bio, stories, and content CTAs.</p></div>
              <div><strong>3</strong><p>Write short, consistent issues and track who actually engages.</p></div>
            </div>
          </section>

          <section className="testimonial panel">
            <p className="quote">“I stopped renting my audience from social platforms. Pulseletter gave me a clean home base for my list.”</p>
            <span>Maya R. • Strength coach and creator</span>
          </section>

          <section className="pricing panel" id="pricing">
            <div>
              <span className="eyebrow">Early pricing</span>
              <h2>One clean plan for creators getting serious.</h2>
            </div>
            <div className="price-card">
              <p className="plan">Creator plan</p>
              <p className="price">$29<span>/month</span></p>
              <ul>
                <li>Unlimited lead capture pages</li>
                <li>Newsletter issue composer</li>
                <li>Audience dashboard</li>
                <li>Analytics snapshot</li>
              </ul>
              <button className="btn btn-primary" onClick={() => setView("dashboard")}>Try the working prototype</button>
            </div>
          </section>
        </main>
      ) : (
        <main className="dashboard-page">
          <section className="dashboard-hero panel">
            <div>
              <span className="eyebrow">MVP dashboard prototype</span>
              <h1>Pulseletter Studio</h1>
              <p>Mock data, real UX direction. This is the first working version of the product.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setView("landing")}>Back to landing page</button>
          </section>

          <section className="metrics-grid">
            {metrics.map((metric) => (
              <article className="panel metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <p>{metric.delta}</p>
              </article>
            ))}
          </section>

          <section className="dashboard-grid">
            <article className="panel subscribers-panel">
              <div className="section-heading compact">
                <h2>Subscribers</h2>
                <span>Latest leads</span>
              </div>
              <div className="subscriber-list">
                {subscribers.map((subscriber) => (
                  <div className="subscriber-row" key={subscriber.email}>
                    <div>
                      <strong>{subscriber.name}</strong>
                      <p>{subscriber.email}</p>
                    </div>
                    <div>
                      <span className={`status-chip status-${subscriber.status}`}>{subscriber.status}</span>
                      <p>{subscriber.source}</p>
                    </div>
                    <div>
                      <span className="tag-chip">{subscriber.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel composer-panel">
              <div className="section-heading compact">
                <h2>Issue composer</h2>
                <span>Draft your next send</span>
              </div>
              <label>
                Subject
                <input value={subject} onChange={(event) => setSubject(event.target.value)} />
              </label>
              <label>
                Body
                <textarea rows={8} value={body} onChange={(event) => setBody(event.target.value)} />
              </label>
              <div className="composer-actions">
                <button className="btn btn-primary">Save draft</button>
                <button className="btn btn-secondary">Preview issue</button>
              </div>
              <div className="preview-box">
                <span>Email preview</span>
                <strong>{subject}</strong>
                <p>{previewText}...</p>
              </div>
            </article>

            <article className="panel analytics-panel">
              <div className="section-heading compact">
                <h2>Analytics snapshot</h2>
                <span>What is working now</span>
              </div>
              <div className="analytics-list">
                <div><strong>Top channel</strong><span>Instagram bio • 42%</span></div>
                <div><strong>Best issue</strong><span>"3 mobility wins for busy lifters"</span></div>
                <div><strong>Top CTA</strong><span>Free 5-day shred kickoff</span></div>
                <div><strong>Projected list growth</strong><span>+380 next 30 days</span></div>
              </div>
            </article>

            <article className="panel leadmagnet-panel">
              <div className="section-heading compact">
                <h2>Lead magnet page preview</h2>
                <span>Mobile-first opt-in</span>
              </div>
              <div className="lead-preview">
                <span className="eyebrow">Free guide</span>
                <h3>Steal my 5-day strength reset</h3>
                <p>Short workouts, protein targets, and a reset checklist for followers who need structure.</p>
                <input value="creator@brand.com" readOnly />
                <button className="btn btn-primary btn-full">Get the guide</button>
              </div>
            </article>

            <article className="panel issue-ideas-panel">
              <div className="section-heading compact">
                <h2>Issue ideas</h2>
                <span>Quick prompts for consistency</span>
              </div>
              <ul className="ideas-list">
                {issueIdeas.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </article>
          </section>
        </main>
      )}
    </div>
  );
}

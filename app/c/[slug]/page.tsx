import { notFound } from "next/navigation";

import { addPublicSubscriberAction } from "@/lib/actions";
import { getProfileBySlug } from "@/lib/queries";

export default async function CreatorSignupPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subscribed?: string }>;
}) {
  const { slug } = await params;
  const profile = await getProfileBySlug(slug);
  const resolvedSearchParams = await searchParams;

  if (!profile) {
    notFound();
  }

  return (
    <main className="shell">
      <section className="panel hero">
        <div className="hero-copy">
          <span className="eyebrow">Creator signup page</span>
          <div>
            <h1>{profile.display_name ?? "Creator"} newsletter</h1>
            <p>
              Join for weekly training ideas, fitness business notes, and new offers from this creator.
            </p>
          </div>
          {resolvedSearchParams.subscribed === "1" ? (
            <div className="success">You are subscribed. The creator can now manage you inside Pulseletter.</div>
          ) : null}
          <form action={addPublicSubscriberAction}>
            <div className="form-grid">
              <label>
                Name
                <input name="name" placeholder="Jordan Miles" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="jordan@example.com" required />
              </label>
            </div>
            <label>
              Source
              <input name="source" defaultValue={`Public page: ${slug}`} required />
            </label>
            <input type="hidden" name="slug" value={slug} />
            <button className="button" type="submit">
              Subscribe
            </button>
          </form>
        </div>
        <div className="stack">
          <div className="hero-card">
            <span className="eyebrow">Owned audience</span>
            <strong>No rented reach</strong>
            <p>Subscribers here persist into the creator’s Pulseletter workspace instead of disappearing into platform analytics.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

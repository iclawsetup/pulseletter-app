import { redirect } from "next/navigation";

import { requestMagicLinkAction } from "@/lib/actions";
import { hasSupabaseEnv } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const resolvedSearchParams = await searchParams;

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="shell">
      <section className="panel auth-panel">
        <span className="eyebrow">Creator access</span>
        <h1>Sign in with a magic link.</h1>
        <p>
          Pulseletter uses Supabase Auth. Enter your email and we will send a secure sign-in link back to your inbox.
        </p>
        {!hasSupabaseEnv() ? (
          <div className="warning">
            Supabase credentials are not configured yet. The form is ready, but login cannot complete until env vars are set.
          </div>
        ) : null}
        {resolvedSearchParams.sent === "1" ? (
          <div className="success">Magic link sent. Check your inbox and open the link on this same device.</div>
        ) : null}
        <form action={requestMagicLinkAction}>
          <label>
            Email
            <input name="email" type="email" placeholder="coach@example.com" required />
          </label>
          <button className="button" type="submit">
            Send magic link
          </button>
        </form>
      </section>
    </main>
  );
}

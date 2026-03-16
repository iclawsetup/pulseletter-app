"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAppUrl, hasSupabaseEnv, isDemoMode } from "@/lib/env";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function getAuthenticatedUser() {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return { supabase: null, user: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { supabase, user };
}

export async function requestMagicLinkAction(formData: FormData) {
  if (isDemoMode()) {
    redirect("/login?sent=1&demo=1");
  }

  if (!hasSupabaseEnv()) {
    redirect("/login");
  }

  const email = getString(formData, "email");

  if (!email) {
    redirect("/login");
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/login");
  }

  await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${getAppUrl()}/auth/confirm?next=/dashboard`,
    },
  });

  redirect("/login?sent=1");
}

export async function signOutAction() {
  const supabase = await createServerSupabaseClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  redirect(isDemoMode() ? "/login?demo=1" : "/login");
}

export async function addDashboardSubscriberAction(formData: FormData) {
  if (isDemoMode()) {
    redirect("/dashboard?demoSaved=subscriber");
  }

  const { supabase, user } = await getAuthenticatedUser();

  if (!supabase || !user) {
    redirect("/login");
  }

  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const source = getString(formData, "source");
  const notes = getString(formData, "notes");

  if (!name || !email || !source) {
    redirect("/dashboard");
  }

  const subscribersTable: any = supabase.from("subscribers");
  await subscribersTable.insert({
    creator_id: user.id,
    name,
    email,
    source,
    notes: notes || null,
  });

  revalidatePath("/dashboard");
}

export async function createIssueAction(formData: FormData) {
  if (isDemoMode()) {
    const status = getString(formData, "status") === "published" ? "published" : "draft";
    redirect(`/dashboard?demoSaved=${status}`);
  }

  const { supabase, user } = await getAuthenticatedUser();

  if (!supabase || !user) {
    redirect("/login");
  }

  const subject = getString(formData, "subject");
  const previewText = getString(formData, "previewText");
  const body = getString(formData, "body");
  const status = getString(formData, "status") === "published" ? "published" : "draft";

  if (!subject || !body) {
    redirect("/dashboard");
  }

  const issuesTable: any = supabase.from("newsletter_issues");
  await issuesTable.insert({
    creator_id: user.id,
    subject,
    preview_text: previewText || null,
    body,
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
  });

  revalidatePath("/dashboard");
}

export async function addPublicSubscriberAction(formData: FormData) {
  const slug = getString(formData, "slug");

  if (isDemoMode()) {
    redirect(`/c/${slug}?subscribed=1&demo=1`);
  }

  const admin = createAdminSupabaseClient();

  if (!admin) {
    redirect("/");
  }

  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const source = getString(formData, "source");

  if (!name || !email || !source || !slug) {
    redirect("/");
  }

  const { data: profile } = (await admin
    .from("creator_profiles")
    .select("id, public_slug")
    .eq("public_slug", slug)
    .maybeSingle()) as { data: any };

  if (!profile) {
    redirect("/");
  }

  const subscribersTable: any = admin.from("subscribers");
  await subscribersTable.insert({
    creator_id: profile.id,
    name,
    email,
    source,
    notes: `Captured from /c/${profile.public_slug}`,
  });

  redirect(`/c/${profile.public_slug}?subscribed=1`);
}

import { cache } from "react";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const getUserProfile = cache(async (userId: string) => {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return null;
  }

  const { data } = await supabase.from("creator_profiles").select("*").eq("id", userId).maybeSingle();

  return data;
});

export const getSubscribersForUser = cache(async (userId: string) => {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data } = await supabase
    .from("subscribers")
    .select("*")
    .eq("creator_id", userId)
    .order("created_at", { ascending: false });

  return data ?? [];
});

export const getIssuesForUser = cache(async (userId: string) => {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data } = await supabase
    .from("newsletter_issues")
    .select("*")
    .eq("creator_id", userId)
    .order("created_at", { ascending: false });

  return data ?? [];
});

export const getDashboardMetrics = cache(async (userId: string) => {
  const [subscribers, issues] = await Promise.all([getSubscribersForUser(userId), getIssuesForUser(userId)]);

  return {
    subscriberCount: subscribers.length,
    draftIssueCount: issues.filter((issue) => issue.status === "draft").length,
    publishedIssueCount: issues.filter((issue) => issue.status === "published").length,
  };
});

export const getProfileBySlug = cache(async (slug: string) => {
  const admin = createAdminSupabaseClient();

  if (!admin) {
    return null;
  }

  const { data } = await admin.from("creator_profiles").select("*").eq("public_slug", slug).maybeSingle();

  return data;
});

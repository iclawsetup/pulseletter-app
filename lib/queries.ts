import { cache } from "react";

import { isDemoMode } from "@/lib/env";
import { MOCK_ISSUES, MOCK_PROFILE, MOCK_SUBSCRIBERS } from "@/lib/mock-data";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const getUserProfile = cache(async (userId: string) => {
  if (isDemoMode() && userId === MOCK_PROFILE.id) {
    return MOCK_PROFILE;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return null;
  }

  const { data } = await supabase.from("creator_profiles").select("*").eq("id", userId).maybeSingle();

  return data;
});

export const getSubscribersForUser = cache(async (userId: string) => {
  if (isDemoMode() && userId === MOCK_PROFILE.id) {
    return MOCK_SUBSCRIBERS;
  }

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
  if (isDemoMode() && userId === MOCK_PROFILE.id) {
    return MOCK_ISSUES;
  }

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
  if (isDemoMode() && slug === MOCK_PROFILE.public_slug) {
    return MOCK_PROFILE;
  }

  const admin = createAdminSupabaseClient();

  if (!admin) {
    return null;
  }

  const { data } = await admin.from("creator_profiles").select("*").eq("public_slug", slug).maybeSingle();

  return data;
});

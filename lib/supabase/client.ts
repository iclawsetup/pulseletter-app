"use client";

import { createBrowserClient } from "@supabase/ssr";

import { getEnv, hasSupabaseEnv } from "@/lib/env";
import type { Database } from "@/lib/supabase/types";

export function createClientSupabaseClient() {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const env = getEnv();

  return createBrowserClient<Database>(env.supabaseUrl!, env.supabaseAnonKey!);
}

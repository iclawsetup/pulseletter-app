import { createClient } from "@supabase/supabase-js";

import { getEnv, hasServiceRoleEnv } from "@/lib/env";
import type { Database } from "@/lib/supabase/types";

export function createAdminSupabaseClient() {
  if (!hasServiceRoleEnv()) {
    return null;
  }

  const env = getEnv();

  return createClient<Database>(env.supabaseUrl!, env.serviceRoleKey!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

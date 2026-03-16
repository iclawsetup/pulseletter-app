const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  resendApiKey: process.env.RESEND_API_KEY,
  resendAudienceId: process.env.RESEND_AUDIENCE_ID,
  resendFromEmail: process.env.RESEND_FROM_EMAIL ?? "Pulseletter <hello@example.com>",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE === "true",
};

export function isDemoMode() {
  return env.demoMode;
}

export function hasSupabaseEnv() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey);
}

export function hasServiceRoleEnv() {
  return hasSupabaseEnv() && Boolean(env.serviceRoleKey);
}

export function getAppUrl() {
  return env.appUrl;
}

export function getEnv() {
  return env;
}

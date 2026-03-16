import { NextRequest, NextResponse } from "next/server";

import { getAppUrl, hasSupabaseEnv } from "@/lib/env";
import { createRouteSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");
  const next = requestUrl.searchParams.get("next") ?? "/dashboard";

  if (!hasSupabaseEnv() || !tokenHash || !type) {
    return NextResponse.redirect(new URL("/login", getAppUrl()));
  }

  const response = NextResponse.redirect(new URL(next, getAppUrl()));
  const supabase = createRouteSupabaseClient(request, response);

  if (!supabase) {
    return NextResponse.redirect(new URL("/login", getAppUrl()));
  }

  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: type as "magiclink" | "email",
  });

  if (error) {
    return NextResponse.redirect(new URL("/login", getAppUrl()));
  }

  return response;
}

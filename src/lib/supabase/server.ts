import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function requireSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  return url;
}

/** Server-side client using the anon key (respects RLS). */
export function createSupabaseServerClient(): SupabaseClient {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }
  return createClient(requireSupabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Service role client — bypasses RLS. Use only in trusted server code
 * (Route Handlers, Server Actions, scripts), never in the browser.
 */
export function createSupabaseServiceRoleClient(): SupabaseClient {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(requireSupabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

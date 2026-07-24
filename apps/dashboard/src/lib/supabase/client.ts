import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseEnv } from "../env.js";

/**
 * Browser-side Supabase client factory. Foundation-only: no queries or auth
 * flows yet — those arrive with feature sprints.
 */
export function createSupabaseBrowserClient() {
  const { url, anonKey } = requireSupabaseEnv();
  return createBrowserClient(url, anonKey);
}

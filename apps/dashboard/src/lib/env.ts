import { z } from "zod";

/**
 * Validated public environment. `NEXT_PUBLIC_*` vars are inlined at build time,
 * so they are referenced directly (not via a dynamic key). They are optional at
 * the foundation stage so the app builds without a configured Supabase project.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
});

type PublicEnv = z.infer<typeof publicEnvSchema>;

/**
 * `safeParse`, not `parse`, on purpose: this module is imported by the Edge
 * middleware, and a *throw at module load* there surfaces as
 * `MIDDLEWARE_INVOCATION_FAILED` before any of our own error handling can run.
 * A missing var is already allowed (optional); safeParse additionally keeps a
 * present-but-malformed value (e.g. a bad URL) from crashing the whole app —
 * it degrades to "not configured" instead.
 */
const parsed = publicEnvSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

export const publicEnv: PublicEnv = parsed.success ? parsed.data : {};

/**
 * Supabase config if both values are present, otherwise `null`. Never throws —
 * for callers (the middleware) that must degrade gracefully rather than crash
 * the Edge runtime when the project is unconfigured.
 */
export function getSupabaseConfig(): { url: string; anonKey: string } | null {
  const url = publicEnv.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

/**
 * Supabase config, or throw. For server contexts (Server Components, the
 * Supabase client factories) where a missing config should surface as a clear,
 * loud error rather than be silently skipped.
 */
export function requireSupabaseEnv(): { url: string; anonKey: string } {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.local.example).",
    );
  }
  return config;
}

import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "./supabase/server.js";

/**
 * Server-side auth helpers for Server Components, Server Actions, and Route
 * Handlers.
 *
 * Middleware already redirects unauthenticated traffic, so in practice these
 * always find a user. They still check, because relying on middleware alone is
 * a single point of failure: a matcher typo, a route that middleware skips, or
 * a Server Action invoked directly would all bypass it. Authorization is
 * checked where the data is read, not only at the edge.
 */

/** The signed-in user, or `null`. Use when signed-out is a valid state. */
export async function getUser(): Promise<User | null> {
  const supabase = await createSupabaseServerClient();
  // getUser(), not getSession() — see the note in supabase/middleware.ts.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/**
 * The signed-in user, or redirect to sign-in.
 *
 * Returns a non-nullable `User`, so callers get a narrowed type instead of a
 * `!` assertion — which is what turns "I checked auth" into something the
 * compiler enforces.
 */
export async function requireUser(): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

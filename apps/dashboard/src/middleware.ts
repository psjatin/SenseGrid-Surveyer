import type { NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/middleware.js";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  /**
   * Run on every route except static assets and images.
   *
   * The matcher is an exclusion rather than an inclusion list on purpose: a new
   * page added later is protected by default. An allow-list would mean every
   * new route ships unauthenticated until someone remembers to add it, and that
   * failure is silent.
   *
   * `_next/static` and `_next/image` are excluded because they are
   * content-hashed public assets — running an auth round trip on each one would
   * add a Supabase call to every asset request.
   */
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};

import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/middleware.js";

export async function middleware(request: NextRequest) {
  try {
    return await updateSession(request);
  } catch (error) {
    // Last-resort guard. `updateSession` already handles its own failures, but
    // middleware must NEVER throw — an uncaught error on the Edge is a
    // `MIDDLEWARE_INVOCATION_FAILED` 500 on every route. Fall through instead;
    // server-side `requireUser()` remains the auth gate.
    console.error("[middleware] unexpected error — passing request through:", error);
    return NextResponse.next();
  }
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

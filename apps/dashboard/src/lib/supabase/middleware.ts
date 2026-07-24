import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "../env.js";

/**
 * Refresh the Supabase session and enforce route access, in middleware.
 *
 * ## Why this has to happen here and nowhere else
 *
 * Supabase access tokens are short-lived. Only middleware can both read the
 * request cookies and write refreshed ones onto the response — a Server
 * Component can read cookies but cannot set them (Next throws), which is why
 * `server.ts` swallows that error. Without this file, a supervisor's session
 * expires mid-shift and every Server Component silently sees a signed-out user.
 *
 * ## The response-object rule
 *
 * `supabaseResponse` must be created before the client and returned unmodified
 * apart from cookies. Creating a *new* `NextResponse` after `getUser()` would
 * discard the refreshed cookies Supabase just wrote, producing a session that
 * refreshes on every request and randomly logs users out. Any redirect below
 * therefore copies the cookies across explicitly.
 *
 * ## Never crash the Edge runtime
 *
 * This runs on the Edge for every request. An uncaught throw here takes the
 * whole site down with `MIDDLEWARE_INVOCATION_FAILED` — every route, including
 * `/login`. So it is defensive: if Supabase is unconfigured it skips session
 * handling, and any runtime failure (network, auth) falls through to a
 * pass-through response. Server-side `requireUser()` remains the real auth gate,
 * so skipping here never exposes a protected page's data.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const supabaseResponse = NextResponse.next({ request });

  const config = getSupabaseConfig();
  if (!config) {
    // Supabase env not present (e.g. not set in the deployment environment).
    // Don't crash the Edge middleware — let the request through. Set
    // NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY to enable session
    // refresh and the redirects below.
    console.warn("[middleware] Supabase env not configured — skipping session refresh.");
    return supabaseResponse;
  }

  try {
    return await refreshAndGuard(request, config);
  } catch (error) {
    // A network/auth failure must not 500 every route. Pass the request through;
    // the server-side auth check still protects pages.
    console.error("[middleware] session refresh failed — passing request through:", error);
    return NextResponse.next({ request });
  }
}

/**
 * The actual session refresh + route guard. Extracted so the caller's try/catch
 * covers every path, including the cookie write-back closure.
 */
async function refreshAndGuard(
  request: NextRequest,
  config: { url: string; anonKey: string },
): Promise<NextResponse> {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        supabaseResponse = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          supabaseResponse.cookies.set(name, value, options);
        }
      },
    },
  });

  // `getUser()` — never `getSession()`. getSession reads the cookie without
  // verifying it, so a forged cookie would pass. getUser revalidates the token
  // against the Supabase auth server, which is the only trustworthy check to
  // make an authorization decision on.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isAuthRoute = pathname.startsWith("/login");

  if (!user && !isAuthRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    // Preserve where they were headed so sign-in can return them there.
    // Only the path is kept — never an absolute URL from user input, which
    // would make this an open redirect.
    redirectUrl.searchParams.set("next", pathname);
    return copyCookies(supabaseResponse, NextResponse.redirect(redirectUrl));
  }

  if (user && isAuthRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";
    return copyCookies(supabaseResponse, NextResponse.redirect(redirectUrl));
  }

  return supabaseResponse;
}

/**
 * Carry any refreshed auth cookies from the Supabase response onto a redirect,
 * so a rotated token is not thrown away by the redirect.
 */
function copyCookies(from: NextResponse, to: NextResponse): NextResponse {
  for (const cookie of from.cookies.getAll()) {
    to.cookies.set(cookie);
  }
  return to;
}

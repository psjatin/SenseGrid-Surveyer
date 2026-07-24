import type { Metadata } from "next";
import { LoginForm } from "../../features/auth/login-form.js";
import { BrandMark } from "../../components/brand/brand-mark.js";

export const metadata: Metadata = { title: "Sign in" };

/**
 * Sign-in page.
 *
 * Unauthenticated users are routed here by middleware, which appends the path
 * they were trying to reach as `?next=`. That value is sanitized below before
 * it is ever used as a redirect target.
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-7 flex flex-col items-center gap-3.5">
          <BrandMark size="lg" />
          <div className="text-center">
            <h1 className="text-xl font-semibold tracking-tightest text-foreground">
              SenseGrid Console
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to your workspace</p>
          </div>
        </div>

        <div className="rounded-panel border border-border bg-card p-7 shadow-card">
          <LoginForm next={safeNext(next)} />
        </div>

        <p className="mt-5 text-center text-xs text-subtle-foreground">
          SenseGrid · Traffic survey infrastructure
        </p>
      </div>
    </main>
  );
}

/**
 * Constrain the post-login redirect to a path on this origin.
 *
 * `?next=` is attacker-controllable — anyone can send a user a link with it
 * set. Without this, `?next=https://evil.example` would send a freshly
 * authenticated supervisor straight off-site: a textbook open redirect, and an
 * effective phishing primitive because the hop starts on a trusted domain.
 *
 * Rejecting anything that does not start with a single `/` covers absolute
 * URLs, scheme-relative `//evil.example`, and backslash variants that some
 * parsers normalise to a slash.
 */
function safeNext(next: string | undefined): string {
  if (!next) return "/";
  if (!next.startsWith("/")) return "/";
  if (next.startsWith("//") || next.startsWith("/\\")) return "/";
  return next;
}

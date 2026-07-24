"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@sensegrid/ui";
import { createSupabaseBrowserClient } from "../../lib/supabase/client.js";

/**
 * Sign out.
 *
 * `router.refresh()` after `signOut()` is what actually ends the session from
 * the server's point of view: it re-runs middleware, which sees no user and
 * redirects to `/login`. Navigating client-side without the refresh would leave
 * cached Server Component payloads for the signed-out user still rendered.
 */
export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  const handleClick = React.useCallback(async () => {
    setPending(true);
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }, [router]);

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start"
      disabled={pending}
      onClick={() => void handleClick()}
    >
      {pending ? "Signing out…" : "Sign out"}
    </Button>
  );
}

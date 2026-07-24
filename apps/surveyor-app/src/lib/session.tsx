import * as React from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

/**
 * Session state for the surveyor app.
 *
 * `status` is a three-state machine rather than a `session | null` plus a
 * boolean, because "we have not checked yet" and "checked, definitely signed
 * out" must not be conflated. Conflating them is what produces the flash of the
 * sign-in screen on every cold start, and — worse — a redirect away from a deep
 * link before the stored session has been read back out of the keystore.
 */
export type SessionStatus = "loading" | "authenticated" | "unauthenticated";

interface SessionContextValue {
  status: SessionStatus;
  session: Session | null;
  signOut: () => Promise<void>;
}

const SessionContext = React.createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null);
  const [status, setStatus] = React.useState<SessionStatus>("loading");

  React.useEffect(() => {
    let active = true;

    // Read the persisted session first so a warm start resolves without a
    // network round trip.
    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setStatus(data.session ? "authenticated" : "unauthenticated");
    });

    // Then subscribe. This fires for sign-in, sign-out, token refresh, and
    // user updates — including refreshes that happen while the app is
    // backgrounded, which is why we cannot rely on the initial read alone.
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, next) => {
      if (!active) return;
      setSession(next);
      setStatus(next ? "authenticated" : "unauthenticated");
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const signOut = React.useCallback(async () => {
    await supabase.auth.signOut();
    // No local state reset here — `onAuthStateChange` is the single writer, so
    // the UI cannot end up disagreeing with the client's real auth state.
  }, []);

  const value = React.useMemo<SessionContextValue>(
    () => ({ status, session, signOut }),
    [status, session, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = React.useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSession must be used within a <SessionProvider>.");
  }
  return ctx;
}

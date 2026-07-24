import * as React from "react";
import { Alert } from "react-native";
import { useSession } from "@/lib/session";
import { Button } from "./button";

/**
 * Sign out.
 *
 * No navigation call here — signing out flips the session, `AuthGate` observes
 * it and redirects. Keeping navigation out of the action means there is exactly
 * one place that decides where an unauthenticated user goes.
 */
export function SignOutButton() {
  const { signOut } = useSession();
  const [pending, setPending] = React.useState(false);

  const handlePress = React.useCallback(() => {
    setPending(true);
    void signOut()
      .catch(() => {
        // A failed sign-out leaves a live session on a shared field device, so
        // it must be surfaced rather than swallowed.
        Alert.alert("Could not sign out", "Check your connection and try again.");
      })
      .finally(() => setPending(false));
  }, [signOut]);

  return <Button label="Sign out" variant="outline" onPress={handlePress} loading={pending} />;
}

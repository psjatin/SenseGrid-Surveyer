import * as React from "react";
import { ActivityIndicator, View } from "react-native";
import { Slot, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider, useSession } from "@/lib/session";
import { queryClient } from "@/lib/query-client";
import { colors } from "@/lib/theme";

/**
 * Root layout — providers and the auth gate.
 *
 * Provider order matters: `SessionProvider` must sit outside `AuthGate` so the
 * gate can read session state, and `QueryClientProvider` wraps everything so a
 * query fired during sign-in still has a client.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <StatusBar style="dark" />
          <AuthGate />
        </SessionProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

/**
 * Redirects between the authenticated and unauthenticated route groups.
 *
 * Two rules that are easy to get wrong and are the reason this is centralized
 * rather than repeated per screen:
 *
 * 1. **Nothing is decided while `status === "loading"`.** Redirecting during
 *    the initial keystore read would bounce a signed-in surveyor to the
 *    sign-in screen on every cold start, and would drop deep links.
 *
 * 2. **The redirect runs in an effect, not during render.** expo-router's
 *    navigation state is not mounted on the first render pass; calling
 *    `router.replace` during render warns and is dropped.
 */
function AuthGate() {
  const { status } = useSession();
  const segments = useSegments();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "loading") return;

    const inAuthGroup = segments[0] === "(auth)";

    if (status === "unauthenticated" && !inAuthGroup) {
      router.replace("/(auth)/sign-in");
    } else if (status === "authenticated" && inAuthGroup) {
      router.replace("/");
    }
  }, [status, segments, router]);

  if (status === "loading") {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return <Slot />;
}

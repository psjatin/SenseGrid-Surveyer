"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * Client-side providers.
 *
 * ## Why the QueryClient is created in state, not at module scope
 *
 * A module-scope client is shared across every request on the server. In an SSR
 * app that means one user's cached data can be served to another — a real data
 * leak, not a theoretical one. Creating it inside `useState` gives each browser
 * session its own client, and the lazy initializer means it is created once per
 * mount rather than on every render.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // With SSR, a zero staleTime causes an immediate refetch on the
            // client for data the server already sent. 30s is long enough to
            // avoid that without making the console feel stale.
            staleTime: 30_000,
            retry: (failureCount, error) => {
              const status = (error as { status?: number } | null)?.status;
              // 401/403/404 will not succeed on retry; failing fast surfaces
              // the real problem instead of delaying it three times over.
              if (typeof status === "number" && status >= 400 && status < 500) return false;
              return failureCount < 2;
            },
            refetchOnWindowFocus: true,
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

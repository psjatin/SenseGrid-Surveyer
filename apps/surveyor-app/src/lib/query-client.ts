import { QueryClient } from "@tanstack/react-query";

/**
 * React Query client for the surveyor app.
 *
 * Defaults are tuned for field conditions, which are the opposite of the
 * assumptions React Query ships with:
 *
 * - **Connectivity is intermittent.** Survey points sit on highways and at port
 *   junctions where a request can hang for a minute. Retries use a longer
 *   backoff so a flapping connection is not hammered.
 *
 * - **Data is not hot.** A surveyor's assignment for the day changes rarely, so
 *   a long `staleTime` avoids burning a metered connection re-fetching it.
 *
 * - **Never retry a 4xx.** A 401 means the session died and a 403 means the
 *   assignment was revoked; retrying either wastes battery and delays showing
 *   the user what actually happened.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 24 * 60 * 60 * 1000,
      retry: (failureCount, error) => {
        const status = (error as { status?: number } | null)?.status;
        if (typeof status === "number" && status >= 400 && status < 500) return false;
        return failureCount < 3;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
      // The OS already tells us when the app returns to the foreground; an
      // extra refetch on every window focus is redundant on native.
      refetchOnWindowFocus: false,
    },
    mutations: {
      // Submissions are retried explicitly by the offline queue (Sprint 3),
      // not blindly here — a duplicated survey response is worse than a
      // delayed one.
      retry: false,
    },
  },
});

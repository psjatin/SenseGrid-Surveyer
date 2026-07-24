import { z } from "zod";

/** Contract for the backend liveness endpoint (GET /health). */
export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.string(),
  version: z.string(),
  timestamp: z.string().datetime({ offset: true }),
});
export type HealthResponse = z.infer<typeof healthResponseSchema>;

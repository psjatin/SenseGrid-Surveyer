import { z } from "zod";

/**
 * Canonical error envelope returned by the backend. The dashboard and the
 * surveyor app both decode failures against this shape.
 */
export const apiErrorSchema = z.object({
  statusCode: z.number().int(),
  error: z.string(),
  message: z.union([z.string(), z.array(z.string())]),
  /** Opaque correlation id for tracing a failed request across services. */
  correlationId: z.string().optional(),
});
export type ApiError = z.infer<typeof apiErrorSchema>;

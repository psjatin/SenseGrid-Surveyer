import { describe, expect, it } from "vitest";
import { z } from "zod";
import { paginationQuerySchema, paginated } from "./primitives.js";
import { apiErrorSchema } from "./api-error.js";
import { healthResponseSchema } from "./health.js";

describe("primitives", () => {
  it("applies pagination defaults", () => {
    expect(paginationQuerySchema.parse({})).toEqual({ page: 1, pageSize: 20 });
  });

  it("coerces and bounds pagination", () => {
    expect(paginationQuerySchema.parse({ page: "3", pageSize: "50" })).toEqual({
      page: 3,
      pageSize: 50,
    });
    expect(() => paginationQuerySchema.parse({ pageSize: 1000 })).toThrow();
  });

  it("paginated() wraps an item schema", () => {
    const schema = paginated(z.object({ id: z.string() }));
    const parsed = schema.parse({
      data: [{ id: "a" }],
      page: 1,
      pageSize: 20,
      total: 1,
    });
    expect(parsed.data).toHaveLength(1);
  });
});

describe("apiErrorSchema", () => {
  it("accepts a string or array message", () => {
    expect(
      apiErrorSchema.parse({ statusCode: 400, error: "Bad Request", message: "nope" }).message,
    ).toBe("nope");
    expect(
      apiErrorSchema.parse({ statusCode: 422, error: "Unprocessable", message: ["a", "b"] })
        .message,
    ).toEqual(["a", "b"]);
  });
});

describe("healthResponseSchema", () => {
  it("validates a well-formed health payload", () => {
    const payload = {
      status: "ok" as const,
      service: "backend",
      version: "0.0.0",
      timestamp: new Date().toISOString(),
    };
    expect(healthResponseSchema.parse(payload)).toEqual(payload);
  });
});

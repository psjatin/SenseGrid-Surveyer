import { describe, expect, it } from "vitest";
import { healthResponseSchema } from "@sensegrid/contracts";
import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("returns a payload matching the health contract", () => {
    const result = new HealthController().check();
    expect(healthResponseSchema.parse(result)).toEqual(result);
    expect(result.status).toBe("ok");
  });
});

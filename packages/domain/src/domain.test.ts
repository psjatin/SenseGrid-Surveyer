import { describe, expect, it } from "vitest";
import { UserId, ProjectId } from "./ids.js";
import { UserRole, isUserRole, canAccessDashboard } from "./roles.js";

const VALID_UUID = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";

describe("branded ids", () => {
  it("constructs a valid id", () => {
    const r = UserId(VALID_UUID);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value).toBe(VALID_UUID);
  });

  it("rejects a non-uuid", () => {
    const r = ProjectId("not-a-uuid");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error.message).toContain("Invalid id");
  });
});

describe("roles", () => {
  it("recognizes valid roles", () => {
    expect(isUserRole("OWNER")).toBe(true);
    expect(isUserRole("ADMIN")).toBe(false);
  });

  it("gates dashboard access to owner/supervisor", () => {
    expect(canAccessDashboard(UserRole.Owner)).toBe(true);
    expect(canAccessDashboard(UserRole.Supervisor)).toBe(true);
    expect(canAccessDashboard(UserRole.Surveyor)).toBe(false);
  });
});

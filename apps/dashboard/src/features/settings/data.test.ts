import { describe, expect, it } from "vitest";
import { getSettingsData } from "./data.js";

describe("getSettingsData", () => {
  it("resolves organization plus the workspace lists", async () => {
    const data = await getSettingsData();
    expect(data.organization.name).toBeTruthy();
    expect(data.users.length).toBeGreaterThan(0);
    expect(data.vehicleClasses.length).toBeGreaterThan(0);
    expect(data.apiKeys.length).toBeGreaterThan(0);
  });
});

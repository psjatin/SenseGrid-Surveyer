import { describe, expect, it } from "vitest";
import { getPeople } from "./data.js";

describe("getPeople", () => {
  it("resolves the surveyor roster", async () => {
    const people = await getPeople();
    expect(people.length).toBeGreaterThan(0);
    expect(people.every((p) => p.name && p.status)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { isDefined, isNonEmptyString, isRecord, assertNever } from "./guards.js";

describe("guards", () => {
  it("isDefined filters null/undefined", () => {
    expect([1, null, 2, undefined].filter(isDefined)).toEqual([1, 2]);
  });

  it("isNonEmptyString rejects blank strings", () => {
    expect(isNonEmptyString("x")).toBe(true);
    expect(isNonEmptyString("  ")).toBe(false);
    expect(isNonEmptyString(123)).toBe(false);
  });

  it("isRecord identifies plain objects only", () => {
    expect(isRecord({ a: 1 })).toBe(true);
    expect(isRecord([])).toBe(false);
    expect(isRecord(null)).toBe(false);
  });

  it("assertNever always throws", () => {
    expect(() => assertNever("x" as never)).toThrow("Unexpected value");
  });
});

import { describe, expect, it } from "vitest";
import { ok, err, isOk, isErr, unwrap } from "./result.js";

describe("Result", () => {
  it("constructs Ok values", () => {
    const r = ok(42);
    expect(isOk(r)).toBe(true);
    expect(isErr(r)).toBe(false);
    if (r.ok) expect(r.value).toBe(42);
  });

  it("constructs Err values", () => {
    const r = err("boom");
    expect(isErr(r)).toBe(true);
    if (!r.ok) expect(r.error).toBe("boom");
  });

  it("unwraps Ok to its value", () => {
    expect(unwrap(ok("hello"))).toBe("hello");
  });

  it("unwrap throws on Err", () => {
    expect(() => unwrap(err(new Error("nope")))).toThrow("nope");
  });

  it("unwrap wraps non-Error failures", () => {
    expect(() => unwrap(err("string-error"))).toThrow("string-error");
  });
});

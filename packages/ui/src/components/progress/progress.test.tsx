import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "./progress.js";
import { initialsFromName } from "../avatar/avatar.js";

describe("Progress", () => {
  it("exposes the value through the ARIA progressbar contract", () => {
    render(<Progress value={68} aria-label="Project completion" />);
    const bar = screen.getByRole("progressbar", { name: "Project completion" });
    expect(bar).toHaveAttribute("aria-valuenow", "68");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  it("clamps out-of-range values rather than passing them to assistive tech", () => {
    const { rerender } = render(<Progress value={140} aria-label="p" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");

    rerender(<Progress value={-20} aria-label="p" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("treats a non-finite value as zero instead of emitting NaN", () => {
    render(<Progress value={Number.NaN} aria-label="p" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("initialsFromName", () => {
  it("takes the first and last name initials", () => {
    expect(initialsFromName("Lakshmi Venkat")).toBe("LV");
  });

  it("uses the outermost parts of a three-part name", () => {
    expect(initialsFromName("Priya Subramani Rao")).toBe("PR");
  });

  it("returns a single letter for a mononym rather than doubling it", () => {
    expect(initialsFromName("Rafi")).toBe("R");
  });

  it("tolerates padding and collapsed whitespace", () => {
    expect(initialsFromName("  arjun   mehta  ")).toBe("AM");
  });

  it("returns an empty string for an unnamed record", () => {
    expect(initialsFromName("   ")).toBe("");
  });
});

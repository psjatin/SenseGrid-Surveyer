import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./badge.js";
import { StatusDot } from "../status-dot/status-dot.js";
import { TONES } from "../../lib/tone.js";

describe("Badge", () => {
  it("renders its label", () => {
    render(<Badge tone="warning">Pending review</Badge>);
    expect(screen.getByText("Pending review")).toBeInTheDocument();
  });

  it("pairs each tone's soft background with its own foreground", () => {
    // The pairing is the accessibility contract — a soft fill is only legible
    // with its matching text color, so no tone may ship one without the other.
    for (const tone of TONES) {
      const { container, unmount } = render(<Badge tone={tone}>label</Badge>);
      const cls = container.firstElementChild?.className ?? "";
      expect(cls, `tone "${tone}" is missing a background`).toMatch(/\bbg-/);
      expect(cls, `tone "${tone}" is missing a foreground`).toMatch(/\btext-(?!2xs\b)/);
      unmount();
    }
  });

  it("ignores tone when emphasis is solid", () => {
    const { container } = render(
      <Badge tone="critical" emphasis="solid">
        Owner
      </Badge>,
    );
    const cls = container.firstElementChild?.className ?? "";
    expect(cls).toContain("bg-foreground");
    expect(cls).not.toContain("bg-status-critical-soft");
  });
});

describe("StatusDot", () => {
  it("is hidden from assistive tech when an adjacent label carries the meaning", () => {
    const { container } = render(<StatusDot tone="done" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("exposes an accessible name when it stands alone", () => {
    render(<StatusDot tone="critical" label="Sync failed" />);
    // Announced via visually-hidden text, so it is both readable and invisible.
    expect(screen.getByRole("status")).toHaveTextContent("Sync failed");
  });

  it("does not animate unless explicitly marked live", () => {
    const { container, rerender } = render(<StatusDot tone="active" />);
    expect(container.firstElementChild?.className).not.toContain("animate-pulse-dot");

    rerender(<StatusDot tone="active" pulse />);
    expect(container.firstElementChild?.className).toContain("animate-pulse-dot");
  });
});

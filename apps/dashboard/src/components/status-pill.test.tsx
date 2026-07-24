import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusPill } from "./status-pill.js";

describe("StatusPill", () => {
  it("renders the default survey label for a tone", () => {
    render(<StatusPill tone="done" />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  it("prefers an explicit label when provided", () => {
    render(<StatusPill tone="warning" label="In review" />);
    expect(screen.getByText("In review")).toBeInTheDocument();
    expect(screen.queryByText("Attention")).not.toBeInTheDocument();
  });
});

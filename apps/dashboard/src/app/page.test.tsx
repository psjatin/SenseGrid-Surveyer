import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "./page.js";

describe("HomePage (foundation)", () => {
  it("renders the foundation heading", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /dashboard foundation is live/i }),
    ).toBeInTheDocument();
  });

  it("renders design-system buttons", () => {
    render(<HomePage />);
    expect(screen.getByRole("button", { name: /primary action/i })).toBeInTheDocument();
  });
});

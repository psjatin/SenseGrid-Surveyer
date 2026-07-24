import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./input.js";
import { Label } from "../label/label.js";

describe("Input", () => {
  it("is associated with its label, so clicking the label focuses it", async () => {
    render(
      <>
        <Label htmlFor="email">Work email</Label>
        <Input id="email" type="email" />
      </>,
    );
    await userEvent.click(screen.getByText("Work email"));
    expect(screen.getByLabelText("Work email")).toHaveFocus();
  });

  it("accepts typed input", async () => {
    render(<Input aria-label="Search" />);
    const input = screen.getByRole("textbox", { name: "Search" });
    await userEvent.type(input, "Sriperumbudur");
    expect(input).toHaveValue("Sriperumbudur");
  });

  it("styles the invalid state from aria-invalid, keeping visuals and a11y in sync", () => {
    render(<Input aria-label="Email" aria-invalid />);
    // The class is conditioned on the attribute itself, so a form library that
    // sets aria-invalid can never produce a valid-looking invalid field.
    expect(screen.getByRole("textbox")).toHaveClass("aria-[invalid=true]:border-destructive");
  });

  it("does not forward the visual size scale to the DOM as the native size attribute", () => {
    render(<Input aria-label="Email" size="lg" />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("size");
  });
});

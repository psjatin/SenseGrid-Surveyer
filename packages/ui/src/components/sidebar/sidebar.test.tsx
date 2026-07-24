import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SidebarNavItem } from "./sidebar.js";

describe("SidebarNavItem", () => {
  it("announces the active destination with aria-current", () => {
    render(<SidebarNavItem active href="/projects" />);
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page");
  });

  it("omits aria-current when inactive", () => {
    render(<SidebarNavItem href="/projects" />);
    expect(screen.getByRole("link")).not.toHaveAttribute("aria-current");
  });

  it("renders inside a list item so the nav is a real list", () => {
    const { container } = render(<SidebarNavItem href="/projects" />);
    expect(container.firstElementChild?.tagName).toBe("LI");
  });
});

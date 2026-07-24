import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb.js";

function Fixture() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Chennai Peripheral Ring Road</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

describe("Breadcrumb", () => {
  it("exposes a labelled breadcrumb navigation landmark", () => {
    render(<Fixture />);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
  });

  it("renders intermediate crumbs as links", () => {
    render(<Fixture />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
  });

  it("marks the leaf as the current page and does not link it", () => {
    render(<Fixture />);
    const current = screen.getByText("Chennai Peripheral Ring Road");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(
      screen.queryByRole("link", { name: "Chennai Peripheral Ring Road" }),
    ).not.toBeInTheDocument();
  });

  it("hides separators from assistive technology", () => {
    render(<Fixture />);
    const list = screen.getByRole("list");
    // The separator <li> is aria-hidden, so only the two content items are
    // exposed as listitems.
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(list).toBeInTheDocument();
  });
});

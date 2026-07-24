import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ProjectsTable } from "./projects-table.js";
import type { ProjectRow } from "./types.js";

const rows: ProjectRow[] = [
  { id: "alpha", name: "Alpha O-D", client: "C1", type: "O-D Interview", points: 3, pct: 50, status: "active", updated: "1m ago", href: "/projects/alpha" },
  { id: "bravo", name: "Bravo Counts", client: "C2", type: "Pedestrian Count", points: 2, pct: 100, status: "done", updated: "2d ago", href: "/projects/bravo" },
];

describe("ProjectsTable", () => {
  it("shows all rows by default", () => {
    render(<ProjectsTable projects={rows} />);
    expect(screen.getByText("Alpha O-D")).toBeInTheDocument();
    expect(screen.getByText("Bravo Counts")).toBeInTheDocument();
  });

  it("filters rows by status when a chip is chosen", () => {
    render(<ProjectsTable projects={rows} />);
    fireEvent.click(screen.getByRole("button", { name: "Active" }));
    expect(screen.getByText("Alpha O-D")).toBeInTheDocument();
    expect(screen.queryByText("Bravo Counts")).not.toBeInTheDocument();
  });

  it("shows an empty state when a filter matches nothing", () => {
    render(<ProjectsTable projects={[rows[0]!]} />);
    fireEvent.click(screen.getByRole("button", { name: "Completed" }));
    expect(screen.getByText(/no projects match/i)).toBeInTheDocument();
  });
});

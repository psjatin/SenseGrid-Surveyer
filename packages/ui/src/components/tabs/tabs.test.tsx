import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js";

function Fixture() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="points">Points</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview panel</TabsContent>
      <TabsContent value="points">Points panel</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("shows the default tab's content", () => {
    render(<Fixture />);
    expect(screen.getByText("Overview panel")).toBeInTheDocument();
    expect(screen.queryByText("Points panel")).not.toBeInTheDocument();
  });

  it("marks the active trigger as selected", () => {
    render(<Fixture />);
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
  });

  it("switches content when another tab is clicked", async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole("tab", { name: "Points" }));
    expect(screen.getByText("Points panel")).toBeInTheDocument();
    expect(screen.queryByText("Overview panel")).not.toBeInTheDocument();
  });
});

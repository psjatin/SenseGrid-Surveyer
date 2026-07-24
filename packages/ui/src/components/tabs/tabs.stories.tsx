import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js";

const meta = {
  title: "Primitives/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The project workspace tab bar. */
export const Workspace: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[560px]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="points">Points</TabsTrigger>
        <TabsTrigger value="sessions">Sessions</TabsTrigger>
        <TabsTrigger value="assignments">Assignments</TabsTrigger>
        <TabsTrigger value="responses">Responses</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="py-4 text-sm text-muted-foreground">
        Overview content
      </TabsContent>
      <TabsContent value="points" className="py-4 text-sm text-muted-foreground">
        Points content
      </TabsContent>
      <TabsContent value="sessions" className="py-4 text-sm text-muted-foreground">
        Sessions content
      </TabsContent>
      <TabsContent value="assignments" className="py-4 text-sm text-muted-foreground">
        Assignments content
      </TabsContent>
      <TabsContent value="responses" className="py-4 text-sm text-muted-foreground">
        Responses content
      </TabsContent>
    </Tabs>
  ),
};

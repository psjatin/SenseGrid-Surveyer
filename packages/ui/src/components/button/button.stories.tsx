import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button.js";

const meta = {
  title: "Primitives/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "outline",
        "outline-primary",
        "secondary",
        "success",
        "destructive",
        "ghost",
        "link",
      ],
    },
    size: { control: "select", options: ["xs", "sm", "md", "lg", "icon"] },
    disabled: { control: "boolean" },
  },
  args: { children: "Button" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Outline: Story = { args: { variant: "outline" } };
export const OutlinePrimary: Story = {
  args: { variant: "outline-primary", children: "Open workspace" },
};
export const Secondary: Story = { args: { variant: "secondary" } };
export const Success: Story = { args: { variant: "success", children: "Approve" } };
export const Destructive: Story = { args: { variant: "destructive", children: "Revoke" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Link: Story = { args: { variant: "link" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Button variant="outline">Reject</Button>
      <Button variant="outline-primary">Open workspace</Button>
      <Button variant="secondary">Filter</Button>
      <Button variant="success">Approve</Button>
      <Button variant="destructive">Revoke key</Button>
      <Button variant="ghost">Dismiss</Button>
      <Button variant="link">Learn more</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button size="xs">Resolve</Button>
      <Button size="sm">Invite</Button>
      <Button size="md">New project</Button>
      <Button size="lg">Sign in</Button>
    </div>
  ),
};

/**
 * The affirmative/neutral pairing the console uses on review surfaces —
 * `success` to approve, `outline` (not `destructive`) to reject, because
 * rejection is reversible.
 */
export const ReviewActions: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm">
        Reject
      </Button>
      <Button variant="success" size="sm">
        Approve
      </Button>
    </div>
  ),
};

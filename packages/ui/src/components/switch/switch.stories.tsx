import type { Meta, StoryObj } from "@storybook/react";
import { Switch } from "./switch.js";

const meta = {
  title: "Primitives/Switch",
  component: Switch,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: { disabled: { control: "boolean" } },
  args: { "aria-label": "Toggle setting" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };

/** In context: a settings row pairs the switch with a label and description. */
export const SettingsRow: Story = {
  render: () => (
    <div className="flex w-80 items-center justify-between gap-4">
      <div>
        <div className="text-sm font-medium text-foreground">Sync failure alerts</div>
        <div className="text-xs text-muted-foreground">Notify me when a device stops syncing.</div>
      </div>
      <Switch aria-label="Sync failure alerts" defaultChecked />
    </div>
  ),
};

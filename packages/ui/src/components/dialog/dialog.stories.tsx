import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../button/button.js";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog.js";

const meta = {
  title: "Primitives/Dialog",
  component: Dialog,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A confirmation modal — the destructive-action pattern from Settings. */
export const Confirm: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Revoke key</Button>
      </DialogTrigger>
      <DialogContent className="w-[440px]">
        <div className="p-5">
          <DialogTitle>Revoke API key</DialogTitle>
          <DialogDescription className="mt-1.5">
            This immediately invalidates the key. Integrations using it will stop working.
          </DialogDescription>
          <div className="mt-5 flex justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive" size="sm">
                Revoke
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  ),
};

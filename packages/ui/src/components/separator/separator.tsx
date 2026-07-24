import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "../../lib/utils.js";

/**
 * Separator.
 *
 * Defaults to `decorative`, which makes Radix render `role="none"` — correct
 * for the vast majority of rules in the console, which are visual grouping and
 * would otherwise add meaningless "separator" announcements to a dense page.
 * Pass `decorative={false}` when the rule genuinely divides two sections a
 * screen-reader user should perceive as distinct.
 *
 * The `weight` prop maps to the design's line hierarchy: `soft` for section
 * splits inside a card, `divider` for row separators in a list.
 */
export interface SeparatorProps
  extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {
  weight?: "default" | "soft" | "divider";
}

export const Separator = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(
  (
    { className, orientation = "horizontal", decorative = true, weight = "soft", ...props },
    ref,
  ) => (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        { default: "bg-border", soft: "bg-border-soft", divider: "bg-divider" }[weight],
        className,
      )}
      {...props}
    />
  ),
);
Separator.displayName = SeparatorPrimitive.Root.displayName;

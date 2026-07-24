import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/utils.js";

/**
 * Form label.
 *
 * Built on Radix's Label rather than a bare `<label>` so that clicking it
 * focuses the associated control even when that control is a composite widget
 * (Select, Checkbox) whose real focus target is not the element `htmlFor`
 * points at.
 *
 * `peer-disabled:` styling assumes the control is a sibling marked `peer` —
 * the standard shadcn field layout.
 */
export const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "font-sans text-xs font-medium text-muted-foreground",
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className,
    )}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

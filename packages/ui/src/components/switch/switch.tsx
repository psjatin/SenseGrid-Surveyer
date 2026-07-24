"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "../../lib/utils.js";

/**
 * Switch — a binary toggle for settings (notifications, feature flags, API
 * scopes).
 *
 * Reserved for state that takes effect immediately and needs no confirmation.
 * Anything that only applies on "Save" is a checkbox, not a switch — the switch
 * implies "this is live now".
 *
 * The track is `primary` when on and `border-strong` (#C9CFD9, the neutral
 * "off" grey from the design) when off; the thumb is a white pill that slides
 * 16px. Built on Radix so it is a real ARIA switch with keyboard support.
 */
const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    ref={ref}
    className={cn(
      "inline-flex h-5 w-[34px] shrink-0 cursor-pointer items-center rounded-full transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "data-[state=checked]:bg-primary data-[state=unchecked]:bg-border-strong",
      className,
    )}
    {...props}
  >
    <SwitchPrimitives.Thumb className="pointer-events-none block h-4 w-4 translate-x-0.5 rounded-full bg-card shadow-sm ring-0 transition-transform data-[state=checked]:translate-x-[16px]" />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };

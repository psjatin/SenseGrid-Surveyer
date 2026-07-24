import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

/**
 * Text input.
 *
 * The design's focus treatment is a border color change *plus* a soft 3px
 * brand-tinted halo — not the default 2px offset ring used by Button. Inputs
 * sit flush inside dense forms where an offset ring would collide with the
 * adjacent field, so the halo is drawn inside the control's own footprint.
 *
 * Invalid state is driven by `aria-invalid`, not a boolean prop. That way the
 * accessible state and the visual state can never disagree — which is exactly
 * the bug that appears when a form library sets one and the developer forgets
 * the other.
 */
export const inputVariants = cva(
  [
    "flex w-full font-sans text-foreground transition-colors",
    "border border-input bg-card",
    "placeholder:text-faint",
    "outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/15",
    "disabled:cursor-not-allowed disabled:bg-muted disabled:text-faint",
    "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive/20",
    // File inputs render their own button; strip its default chrome.
    "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
  ],
  {
    variants: {
      size: {
        /** 32px — filter bars and inline table controls. */
        sm: "h-8 rounded-lg px-2.5 text-xs",
        /** 38px — the default. Settings and detail forms. */
        md: "h-[2.375rem] rounded-lg px-3 text-sm",
        /** 40px — auth and other standalone forms. */
        lg: "h-10 rounded-lg px-3 text-sm",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface InputProps
  // `size` is an intrinsic <input> attribute (a character count). Ours is a
  // visual scale, so the native one is omitted rather than shadowed.
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={cn(inputVariants({ size }), className)} {...props} />
  ),
);
Input.displayName = "Input";

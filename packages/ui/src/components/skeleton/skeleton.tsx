import * as React from "react";
import { cn } from "../../lib/utils.js";

/**
 * Skeleton — loading placeholder.
 *
 * Marked `aria-hidden` with the loading state announced once by the container
 * (`aria-busy`), rather than letting a grid of twelve skeletons each announce
 * itself. Callers wrapping a loading region should do:
 *
 *   <div aria-busy aria-live="polite">…skeletons…</div>
 */
export const Skeleton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  ),
);
Skeleton.displayName = "Skeleton";

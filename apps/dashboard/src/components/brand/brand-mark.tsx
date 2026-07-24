import { cn } from "@sensegrid/ui";

/**
 * The SenseGrid mark — a 2×2 grid in the brand blue, the "sensing grid" motif.
 *
 * Drawn with divs rather than shipped as an SVG asset so it inherits the theme
 * tokens and needs no extra network request in the auth screen's critical path.
 */
export function BrandMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  const isLarge = size === "lg";
  return (
    <div
      aria-hidden
      className={cn(
        "grid shrink-0 grid-cols-2 bg-primary",
        isLarge
          ? "size-11 gap-1 rounded-[0.6875rem] p-2.5 shadow-brand"
          : "size-7 gap-[2.5px] rounded-md p-1.5",
      )}
    >
      <span className="rounded-[1px] bg-primary-foreground" />
      <span className="rounded-[1px] bg-primary-foreground/55" />
      <span className="rounded-[1px] bg-primary-foreground/55" />
      <span className="rounded-[1px] bg-primary-foreground" />
    </div>
  );
}

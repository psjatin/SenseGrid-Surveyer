import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

/**
 * Avatar.
 *
 * The console is initials-first: surveyors and users are shown as a circle with
 * two letters, and photos are the exception. Radix handles the part that is
 * easy to get wrong — the fallback renders only after the image genuinely fails
 * or is still loading, so there is no flash of initials behind a good photo.
 *
 * The whole avatar is `aria-hidden` in list rows because the person's name is
 * always rendered beside it in the design; announcing "AM" before "Arjun Mehta"
 * is noise. Callers that use an avatar *without* an adjacent name should pass
 * an `aria-label` explicitly.
 */
const avatarVariants = cva(
  "relative flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full font-sans font-semibold",
  {
    variants: {
      size: {
        /** 26px — the sidebar account row. */
        xs: "size-[1.625rem] text-[0.6875rem]",
        /** 30px — dense table rows. */
        sm: "size-[1.875rem] text-[0.6875rem]",
        /** 34px — assignment and detail cards. */
        md: "size-[2.125rem] text-xs",
        /** 44px — profile headers. */
        lg: "size-11 text-base",
      },
      tone: {
        /** Neutral grey — the default for surveyors and list rows. */
        neutral: "bg-muted text-muted-foreground",
        /** Brand tint — the signed-in user and assignment owners. */
        brand: "bg-primary-soft text-primary",
      },
    },
    defaultVariants: { size: "sm", tone: "neutral" },
  },
);

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {}

export const Avatar = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(({ className, size, tone, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(avatarVariants({ size, tone }), className)}
    {...props}
  />
));
Avatar.displayName = AvatarPrimitive.Root.displayName;

export const AvatarImage = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image ref={ref} className={cn("size-full object-cover", className)} {...props} />
));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

export const AvatarFallback = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn("flex size-full items-center justify-center leading-none", className)}
    {...props}
  />
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

/**
 * Derive display initials from a person's name.
 *
 * Takes the first letter of the first and last whitespace-separated parts, so
 * "Lakshmi Venkat" → "LV" and "Mohammed Rafi" → "MR". A single-word name yields
 * one letter rather than a doubled one. Returns "" for empty input so the
 * caller can decide what an unnamed record looks like.
 */
export function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

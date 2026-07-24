"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "../../lib/utils.js";

/**
 * Tabs — the underlined tab bar used across the console.
 *
 * The console's tabs are *not* the pill/segmented style shadcn ships by
 * default: they are a row of triggers with a moving underline, matching the
 * project workspace (Overview / Points / Sessions / …) and settings sections.
 * That treatment lives here so every tabbed surface reads identically and a
 * page never re-implements the underline.
 *
 * Built on Radix so keyboard interaction (arrow keys, Home/End), roving
 * tabindex, and `aria-selected` come for free. The list scrolls horizontally
 * rather than wrapping — a workspace can have eight tabs on a narrow viewport.
 */
const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    // The 1px bottom border is the track the active underline sits on; each
    // trigger pulls itself down 1px (-mb-px) so its underline overlaps it.
    className={cn("flex gap-1 overflow-x-auto border-b border-border-soft", className)}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "-mb-px whitespace-nowrap border-b-2 border-transparent px-3 py-2 text-sm font-medium",
      "text-muted-foreground transition-colors hover:text-foreground",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      "disabled:pointer-events-none disabled:opacity-50",
      "data-[state=active]:border-primary data-[state=active]:text-primary",
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("focus-visible:outline-none", className)}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };

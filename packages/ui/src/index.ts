/**
 * `@sensegrid/ui` — the SenseGrid design system.
 *
 * Domain-agnostic React primitives, design tokens, and the app shell. Nothing
 * in here knows what a survey, a project, or a surveyor is; that is what makes
 * it reusable across the console and any future SenseGrid surface.
 *
 * Consumed as **TypeScript source**, not a bundle — see the package README for
 * why, and for the `transpilePackages` requirement that comes with it.
 */

/* Utilities ---------------------------------------------------------------- */
export { cn } from "./lib/utils.js";
export { TONES, toneSolidClass, toneSoftClass, toneTextClass, type Tone } from "./lib/tone.js";

/* Primitives --------------------------------------------------------------- */
export { Button, buttonVariants, type ButtonProps } from "./components/button/button.js";
export { Input, inputVariants, type InputProps } from "./components/input/input.js";
export { Label } from "./components/label/label.js";
export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
  type CardHeaderProps,
} from "./components/card/card.js";
export { Badge, type BadgeProps } from "./components/badge/badge.js";
export { StatusDot, type StatusDotProps } from "./components/status-dot/status-dot.js";
export {
  Avatar,
  AvatarFallback,
  AvatarImage,
  initialsFromName,
  type AvatarProps,
} from "./components/avatar/avatar.js";
export { Separator, type SeparatorProps } from "./components/separator/separator.js";
export { Skeleton } from "./components/skeleton/skeleton.js";
export { Progress, type ProgressProps } from "./components/progress/progress.js";
export {
  StatCard,
  StatCardGroup,
  type StatCardProps,
  type StatCardGroupProps,
} from "./components/stat-card/stat-card.js";
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  type BreadcrumbLinkProps,
} from "./components/breadcrumb/breadcrumb.js";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/tabs/tabs.js";
export { Switch } from "./components/switch/switch.js";
export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogDescription,
  type DialogContentProps,
} from "./components/dialog/dialog.js";

/* Shell -------------------------------------------------------------------- */
export {
  Sidebar,
  SidebarDrawer,
  SidebarFooter,
  SidebarHeader,
  SidebarNav,
  SidebarNavItem,
  type SidebarDrawerProps,
  type SidebarNavItemProps,
} from "./components/sidebar/sidebar.js";
export { Topbar, TopbarSpacer } from "./components/topbar/topbar.js";
export {
  AppShell,
  AppShellContent,
  AppShellMain,
  PageContainer,
} from "./components/app-shell/app-shell.js";

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Avatar,
  AvatarFallback,
  SidebarFooter,
  SidebarHeader,
  SidebarNav,
  SidebarNavItem,
  StatusDot,
  initialsFromName,
} from "@sensegrid/ui";
import { BrandMark } from "../brand/brand-mark.js";
import { isNavItemActive, navItems } from "./nav-items.js";
import { SignOutButton } from "../../features/auth/sign-out-button.js";

export interface SidebarContentProps {
  userName: string;
  userRole: string;
  /** Called after a nav item is chosen — closes the mobile drawer. */
  onNavigate?: () => void;
}

/**
 * The contents of the navigation rail.
 *
 * Rendered twice — once inside the static `<Sidebar>` and once inside the
 * mobile `<SidebarDrawer>` — from this single definition, so the two can never
 * drift. Only one is ever in the accessibility tree at a time, because the
 * chrome components hide the other by breakpoint.
 */
export function SidebarContent({ userName, userRole, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <BrandMark />
        <span className="text-base font-semibold tracking-tightest">SenseGrid</span>
      </SidebarHeader>

      <SidebarNav>
        {navItems.map(({ href, label, icon: Icon }) => (
          <SidebarNavItem key={href} asChild active={isNavItemActive(href, pathname)}>
            <Link href={href} onClick={onNavigate}>
              <Icon strokeWidth={1.5} aria-hidden />
              {label}
            </Link>
          </SidebarNavItem>
        ))}
      </SidebarNav>

      <SidebarFooter>
        <div className="flex flex-col gap-2 rounded-[0.625rem] border border-border p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <StatusDot tone="done" pulse />
            Field network
          </div>
          {/* Placeholder until the presence feed lands — deliberately static
              rather than a fake number that looks live. */}
          <div className="text-xs text-subtle-foreground">Presence feed pending</div>
        </div>

        <div className="flex items-center gap-2.5 px-1">
          <Avatar size="xs" tone="brand">
            <AvatarFallback>{initialsFromName(userName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-medium">{userName}</div>
            <div className="truncate text-2xs text-subtle-foreground">{userRole}</div>
          </div>
        </div>

        <SignOutButton />
      </SidebarFooter>
    </>
  );
}

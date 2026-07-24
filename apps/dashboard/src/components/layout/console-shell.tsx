"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import {
  AppShell,
  AppShellContent,
  AppShellMain,
  Button,
  Sidebar,
  SidebarDrawer,
  Topbar,
  TopbarSpacer,
} from "@sensegrid/ui";
import { SidebarContent } from "./sidebar-content.js";
import { ConsoleBreadcrumbs } from "./console-breadcrumbs.js";
import { CommandPalette, SearchProvider, SearchTrigger } from "../../features/search/index.js";

export interface ConsoleShellProps {
  userName: string;
  userRole: string;
  children: React.ReactNode;
}

/**
 * The console frame.
 *
 * A Client Component only because the mobile drawer needs open/closed state.
 * It is deliberately thin — `children` is passed through from a Server
 * Component layout, so every page underneath still renders on the server and is
 * not dragged into the client bundle by this boundary.
 *
 * Composition, not new chrome: the rail, topbar, and content region all come
 * from `@sensegrid/ui`. The shell only wires in the app-specific pieces — the
 * breadcrumb trail, the search launcher, and the ⌘K palette — around them.
 * `SearchProvider` wraps the whole frame so its keyboard shortcut is global and
 * the topbar trigger and the palette share one state.
 */
export function ConsoleShell({ userName, userRole, children }: ConsoleShellProps) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const closeDrawer = React.useCallback(() => setDrawerOpen(false), []);

  return (
    <SearchProvider>
      <AppShell>
        {/* Keyboard users land here first and can jump the whole rail. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:shadow-overlay"
        >
          Skip to content
        </a>

        <Sidebar>
          <SidebarContent userName={userName} userRole={userRole} />
        </Sidebar>

        <SidebarDrawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SidebarContent userName={userName} userRole={userRole} onNavigate={closeDrawer} />
        </SidebarDrawer>

        <AppShellMain>
          <Topbar>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu aria-hidden />
            </Button>

            <ConsoleBreadcrumbs />
            <TopbarSpacer />
            <SearchTrigger />
          </Topbar>

          <AppShellContent>{children}</AppShellContent>
        </AppShellMain>
      </AppShell>

      {/* Rendered once, portalled by the Dialog — placement here is arbitrary. */}
      <CommandPalette />
    </SearchProvider>
  );
}

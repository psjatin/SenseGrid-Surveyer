"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@sensegrid/ui";
import { buildBreadcrumbs } from "../../features/navigation/breadcrumbs.js";

/**
 * The topbar breadcrumb trail.
 *
 * A thin client wrapper: it reads the current path and renders the design
 * system's {@link Breadcrumb} parts, passing Next's `<Link>` through the
 * `asChild` slot so intermediate crumbs keep client-side navigation. All label
 * resolution lives in {@link buildBreadcrumbs} — this component holds no titles.
 *
 * The trail is single-line in the 54px topbar (`flex-nowrap`), and each label
 * truncates rather than wrapping when a project name is long.
 */
export function ConsoleBreadcrumbs() {
  const pathname = usePathname();
  const crumbs = buildBreadcrumbs(pathname);

  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap overflow-hidden">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <Fragment key={crumb.href ?? crumb.label}>
              <BreadcrumbItem className="min-w-0">
                {crumb.href && !isLast ? (
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/**
 * Platform roles. Owners administer an organization; supervisors manage
 * projects and surveyors; surveyors collect data in the field via the mobile
 * app. Kept as a const object (not a TS enum) for tree-shaking and clean JSON.
 */
export const UserRole = {
  Owner: "OWNER",
  Supervisor: "SUPERVISOR",
  Surveyor: "SURVEYOR",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const ALL_ROLES: readonly UserRole[] = Object.values(UserRole);

export const isUserRole = (value: unknown): value is UserRole =>
  typeof value === "string" && (ALL_ROLES as readonly string[]).includes(value);

/** Roles permitted to sign in to the Supervisor/Owner dashboard. */
export const DASHBOARD_ROLES: readonly UserRole[] = [UserRole.Owner, UserRole.Supervisor];

export const canAccessDashboard = (role: UserRole): boolean => DASHBOARD_ROLES.includes(role);

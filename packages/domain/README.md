# @sensegrid/domain

Shared domain model consumed by the dashboard and the backend. Foundation scope:
identity and roles only — **no survey/project business rules yet.**

## Exports

- **Branded ids** — `UserId`, `ProjectId`, `OrganizationId` with validated
  constructors returning `Result`. Prevents assigning one id type where another
  is expected.
- **Roles** — `UserRole` const, `isUserRole`, `canAccessDashboard`.
- **`Entity`** — base shape (`id`, `createdAt`, `updatedAt`) for persisted models.

Depends on `@sensegrid/contracts` (uuid validation) and `@sensegrid/shared`
(`Result`).

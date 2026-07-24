import { uuidSchema } from "@sensegrid/contracts";
import { type Result, ok, err } from "@sensegrid/shared";

/**
 * Branded identifiers. A `UserId` is a string at runtime but is not assignable
 * to a `ProjectId` at compile time, which prevents a whole class of mix-up bugs
 * (passing the wrong id to the wrong function).
 */
declare const brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [brand]: B };

export type UserId = Brand<string, "UserId">;
export type ProjectId = Brand<string, "ProjectId">;
export type OrganizationId = Brand<string, "OrganizationId">;

/** Generic validated constructor for a branded UUID id. */
function makeId<T extends string>(value: string): Result<T, Error> {
  const parsed = uuidSchema.safeParse(value);
  return parsed.success
    ? ok(value as T)
    : err(new Error(`Invalid id: expected a UUID, received "${value}"`));
}

export const UserId = (value: string): Result<UserId, Error> => makeId<UserId>(value);
export const ProjectId = (value: string): Result<ProjectId, Error> => makeId<ProjectId>(value);
export const OrganizationId = (value: string): Result<OrganizationId, Error> =>
  makeId<OrganizationId>(value);

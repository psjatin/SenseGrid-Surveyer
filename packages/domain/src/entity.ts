/**
 * Base shape every persisted domain entity shares. Concrete entities (added in
 * later sprints) extend this with their own id brand and fields.
 */
export interface Entity<Id extends string = string> {
  readonly id: Id;
  readonly createdAt: string;
  readonly updatedAt: string;
}

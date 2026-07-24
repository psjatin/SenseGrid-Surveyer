import { Button, PageContainer } from "@sensegrid/ui";
import { getPeople } from "../../../features/people/data.js";
import { PeopleTable } from "../../../features/people/people-table.js";

/** Authenticated, request-dependent — render dynamically, never prerender. */
export const dynamic = "force-dynamic";

export default async function PeoplePage() {
  const people = await getPeople();

  return (
    <PageContainer className="space-y-5">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tightest text-foreground">People</h1>
          <p className="mt-0.5 text-sm text-subtle-foreground">52 field surveyors · 38 online now</p>
        </div>
        {/* Invite flow arrives with the people-management feature. */}
        <Button size="sm" className="ml-auto">
          Invite surveyor
        </Button>
      </div>

      <PeopleTable people={people} />
    </PageContainer>
  );
}

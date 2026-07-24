import { Button } from "@sensegrid/ui";

/**
 * Foundation status page. Intentionally contains no business logic or product
 * features — it exists only to prove the app boots and that the design system,
 * tokens, and Tailwind pipeline are wired correctly end-to-end. Real pages
 * (overview, projects, …) are added in later sprints under route groups.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center gap-6 p-8">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">SenseGrid OD Surveyer</p>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard foundation is live</h1>
        <p className="text-muted-foreground">
          Monorepo, design system, and tokens are wired. Feature modules plug in from here.
        </p>
      </div>
      <div className="flex gap-3">
        <Button variant="primary">Primary action</Button>
        <Button variant="outline">Secondary</Button>
      </div>
    </main>
  );
}

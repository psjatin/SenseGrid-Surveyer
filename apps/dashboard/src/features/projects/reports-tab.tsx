import Link from "next/link";
import { FileList, type FileItem } from "../../components/file-list.js";

/** Project Reports tab — reports scoped to this project. */
export function ReportsTab({ reports }: { reports: FileItem[] }) {
  return (
    <div className="flex max-w-[53.75rem] flex-col gap-5">
      <FileList title="Project reports" files={reports} />
      <p className="text-xs text-subtle-foreground">
        Need a new export? Generate one from{" "}
        <Link href="/reports" className="text-primary hover:underline">
          Reports
        </Link>{" "}
        — it will be scoped to this project automatically.
      </p>
    </div>
  );
}

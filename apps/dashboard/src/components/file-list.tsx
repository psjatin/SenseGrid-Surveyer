import { Card, CardHeader, CardTitle } from "@sensegrid/ui";

/** A downloadable artifact (report, export, project file). */
export interface FileItem {
  ext: string;
  name: string;
  meta: string;
}

/** A card list of files, used by Reports and the project Files tab. */
export function FileList({ title, files }: { title?: string; files: FileItem[] }) {
  return (
    <Card overflow="hidden">
      {title ? (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      ) : null}
      {files.map((file) => (
        <div
          key={file.name}
          className="flex items-center gap-3.5 border-b border-divider px-5 py-3.5 transition-colors last:border-b-0 hover:bg-subtle"
        >
          <span className="flex size-[34px] items-center justify-center rounded-lg bg-muted font-mono text-2xs font-semibold text-muted-foreground">
            {file.ext}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-foreground">{file.name}</div>
            <div className="mt-0.5 text-xs text-subtle-foreground">{file.meta}</div>
          </div>
          {/* Download wiring arrives with the export/storage integration. */}
          <button type="button" className="shrink-0 text-xs font-medium text-primary hover:underline">
            Download
          </button>
        </div>
      ))}
    </Card>
  );
}

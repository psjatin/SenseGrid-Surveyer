import { FileList, type FileItem } from "../../components/file-list.js";

/** Project Files tab — supporting documents attached to the project. */
export function FilesTab({ files }: { files: FileItem[] }) {
  return (
    <div className="max-w-[53.75rem]">
      <FileList files={files} />
    </div>
  );
}

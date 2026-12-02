import {
  FileCode2,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
} from "lucide-react";
import { ExtensaoArquivo } from "../../types/FileSystem";

interface FileIconProps {
  readonly tipo: "arquivo" | "diretorio";
  readonly extensao?: ExtensaoArquivo;
  readonly nome?: string;
  readonly aberto?: boolean;
  readonly size?: number;
}

export function FileIcon({
  tipo,
  extensao,
  nome,
  aberto = false,
  size = 16,
}: FileIconProps) {
  if (tipo === "diretorio") {
    return aberto ? (
      <FolderOpen size={size} className="ide-icon-folder" aria-hidden="true" />
    ) : (
      <Folder size={size} className="ide-icon-folder" aria-hidden="true" />
    );
  }

  if (extensao === "md") {
    return <FileText size={size} className="ide-icon-md" aria-hidden="true" />;
  }

  if (nome === "package.json") {
    return (
      <FileCode2 size={size} className="ide-icon-pkg" aria-hidden="true" />
    );
  }

  return <FileJson size={size} className="ide-icon-json" aria-hidden="true" />;
}

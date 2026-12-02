import { X } from "lucide-react";
import { ArquivoVirtual } from "../../types/FileSystem";
import { FileIcon } from "./FileIcon";

interface EditorTabsProps {
  readonly abas: ArquivoVirtual[];
  readonly caminhoAtivo: string | null;
  readonly onSelecionarAba: (caminho: string) => void;
  readonly onFecharAba: (caminho: string) => void;
}

export function EditorTabs({
  abas,
  caminhoAtivo,
  onSelecionarAba,
  onFecharAba,
}: EditorTabsProps) {
  if (abas.length === 0) {
    return null;
  }

  return (
    <div className="ide-tabs" role="tablist" aria-label="Arquivos abertos">
      {abas.map((aba) => {
        const ativa = aba.caminho === caminhoAtivo;
        return (
          <div
            key={aba.caminho}
            role="tab"
            aria-selected={ativa}
            tabIndex={0}
            className={`ide-tab ${ativa ? "is-active" : ""}`}
            onClick={() => onSelecionarAba(aba.caminho)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelecionarAba(aba.caminho);
              }
            }}
            title={aba.caminho}
          >
            <FileIcon
              tipo="arquivo"
              extensao={aba.extensao}
              nome={aba.nome}
              size={14}
            />
            <span className="ide-tab-label">{aba.nome}</span>
            <button
              type="button"
              className="ide-tab-close"
              aria-label={`Fechar ${aba.nome}`}
              onClick={(e) => {
                e.stopPropagation();
                onFecharAba(aba.caminho);
              }}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

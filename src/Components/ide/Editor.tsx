import { Fragment } from "react";
import { ChevronRight, Code2, Eye, FileText } from "lucide-react";
import { ModoVisualizacao } from "../../features/ide/useIdeState";
import { ArquivoVirtual } from "../../types/FileSystem";
import { ReadmeView } from "../views/ReadmeView";

interface EditorProps {
  readonly arquivo: ArquivoVirtual | null;
  readonly modoVisualizacao: ModoVisualizacao;
  readonly onAlternarModo: (caminho: string, modo: ModoVisualizacao) => void;
  readonly onAbrirArquivo: (caminho: string) => void;
  readonly onAlternarTerminal: () => void;
  readonly onReabrirReadme: () => void;
}

export function Editor({
  arquivo,
  modoVisualizacao,
  onAlternarModo,
  onAbrirArquivo,
  onAlternarTerminal,
  onReabrirReadme,
}: EditorProps) {
  if (!arquivo) {
    return (
      <section className="ide-editor ide-editor-empty" aria-label="Editor">
        <div className="ide-empty-state">
          <FileText size={40} className="ide-empty-icon" aria-hidden="true" />
          <p className="ide-empty-title">Nenhum arquivo aberto</p>
          <p className="ide-empty-subtitle">
            Selecione um arquivo no Explorer à esquerda ou abra a apresentação
            inicial.
          </p>
          <button
            type="button"
            className="ide-btn-primary"
            onClick={onReabrirReadme}
          >
            Abrir README.md
          </button>
        </div>
      </section>
    );
  }

  const partesCaminho = arquivo.caminho.split("/");
  const linhasCodigo = arquivo.conteudoBruto.split("\n");

  return (
    <section
      className="ide-editor"
      aria-label={`Editor — ${arquivo.caminho}`}
    >
      <div className="ide-editor-toolbar">
        <nav className="ide-breadcrumbs" aria-label="Caminho do arquivo">
          <span>bruno-portfolio</span>
          {partesCaminho.map((parte, index) => (
            <Fragment key={`${parte}-${index}`}>
              <ChevronRight size={13} aria-hidden="true" />
              <span
                className={
                  index === partesCaminho.length - 1 ? "is-current" : ""
                }
              >
                {parte}
              </span>
            </Fragment>
          ))}
        </nav>

        <div
          className="ide-view-switch"
          role="group"
          aria-label="Modo de visualização"
        >
          <button
            type="button"
            className={`ide-switch-btn ${
              modoVisualizacao === "preview" ? "is-active" : ""
            }`}
            onClick={() => onAlternarModo(arquivo.caminho, "preview")}
            aria-pressed={modoVisualizacao === "preview"}
          >
            <Eye size={14} aria-hidden="true" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            className={`ide-switch-btn ${
              modoVisualizacao === "code" ? "is-active" : ""
            }`}
            onClick={() => onAlternarModo(arquivo.caminho, "code")}
            aria-pressed={modoVisualizacao === "code"}
          >
            <Code2 size={14} aria-hidden="true" />
            <span>{arquivo.linguagem}</span>
          </button>
        </div>
      </div>

      <div className="ide-editor-body">
        {modoVisualizacao === "code" ? (
          <div className="ide-code-view" role="region" aria-label="Código fonte">
            {linhasCodigo.map((linha, idx) => (
              <div key={idx} className="ide-code-line">
                <span className="ide-line-number">{idx + 1}</span>
                <span className="ide-line-content">{linha || " "}</span>
              </div>
            ))}
          </div>
        ) : arquivo.dados.kind === "readme" ? (
          <ReadmeView
            sobre={arquivo.dados.data}
            onAbrirArquivo={onAbrirArquivo}
            onAlternarTerminal={onAlternarTerminal}
          />
        ) : (
          <div className="ide-preview-placeholder">
            <div className="ide-preview-header">
              <span className="ide-preview-badge">{arquivo.linguagem}</span>
              <h1 className="ide-preview-title">{arquivo.nome}</h1>
            </div>
            <pre className="ide-preview-raw">{arquivo.conteudoBruto}</pre>
          </div>
        )}
      </div>
    </section>
  );
}

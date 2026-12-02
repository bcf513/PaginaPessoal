import { GitBranch, TerminalSquare } from "lucide-react";
import { ArquivoVirtual } from "../../types/FileSystem";

interface StatusBarProps {
  readonly arquivoAtivo: ArquivoVirtual | null;
  readonly terminalVisivel: boolean;
  readonly onAlternarTerminal: () => void;
}

export function StatusBar({
  arquivoAtivo,
  terminalVisivel,
  onAlternarTerminal,
}: StatusBarProps) {
  const totalLinhas = arquivoAtivo
    ? arquivoAtivo.conteudoBruto.split("\n").length
    : 0;

  return (
    <footer className="ide-statusbar">
      <div className="ide-statusbar-group">
        <span className="ide-status-item" title="Branch do portfólio">
          <GitBranch size={13} aria-hidden="true" />
          <span>main</span>
        </span>
        <span className="ide-status-item">Portfólio IDE</span>
        <button
          type="button"
          className={`ide-status-btn ${terminalVisivel ? "is-active" : ""}`}
          onClick={onAlternarTerminal}
          aria-pressed={terminalVisivel}
        >
          <TerminalSquare size={13} aria-hidden="true" />
          <span>Terminal</span>
        </button>
      </div>

      <div className="ide-statusbar-group">
        {arquivoAtivo && (
          <>
            <span className="ide-status-item">Ln 1, Col 1</span>
            <span className="ide-status-item">{totalLinhas} linhas</span>
            <span className="ide-status-item">UTF-8</span>
            <span className="ide-status-item">.{arquivoAtivo.extensao}</span>
            <span className="ide-status-item">{arquivoAtivo.linguagem}</span>
          </>
        )}
      </div>
    </footer>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Code2,
  PanelLeft,
  Search,
  TerminalSquare,
} from "lucide-react";
import { todosArquivos } from "../../db/FileSystem";
import { FileIcon } from "./FileIcon";

interface TitleBarProps {
  readonly sidebarVisivel: boolean;
  readonly terminalVisivel: boolean;
  readonly onAlternarSidebar: () => void;
  readonly onAlternarTerminal: () => void;
  readonly onAbrirArquivo: (caminho: string) => void;
}

export function TitleBar({
  sidebarVisivel,
  terminalVisivel,
  onAlternarSidebar,
  onAlternarTerminal,
  onAbrirArquivo,
}: TitleBarProps) {
  const [busca, setBusca] = useState("");
  const [aberto, setAberto] = useState(false);
  const [indiceSelecionado, setIndiceSelecionado] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const resultados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return todosArquivos;
    return todosArquivos.filter(
      (arq) =>
        arq.nome.toLowerCase().includes(termo) ||
        arq.caminho.toLowerCase().includes(termo)
    );
  }, [busca]);

  useEffect(() => {
    function aoClicarFora(event: MouseEvent) {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", aoClicarFora);
    return () => document.removeEventListener("mousedown", aoClicarFora);
  }, []);

  function selecionarArquivo(caminho: string) {
    onAbrirArquivo(caminho);
    setBusca("");
    setAberto(false);
    setIndiceSelecionado(0);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!aberto && (e.key === "ArrowDown" || e.key === "Enter")) {
      setAberto(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndiceSelecionado((prev) =>
        resultados.length > 0 ? (prev + 1) % resultados.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndiceSelecionado((prev) =>
        resultados.length > 0
          ? (prev - 1 + resultados.length) % resultados.length
          : 0
      );
    } else if (e.key === "Enter" && resultados[indiceSelecionado]) {
      e.preventDefault();
      selecionarArquivo(resultados[indiceSelecionado].caminho);
    } else if (e.key === "Escape") {
      setAberto(false);
    }
  }

  return (
    <header className="ide-titlebar">
      <div className="ide-titlebar-left">
        <button
          type="button"
          className="ide-icon-btn"
          onClick={onAlternarSidebar}
          aria-label={
            sidebarVisivel
              ? "Recolher painel lateral"
              : "Expandir painel lateral"
          }
          aria-expanded={sidebarVisivel}
          title="Alternar Explorer"
        >
          <PanelLeft size={17} aria-hidden="true" />
        </button>
        <div className="ide-workspace-badge">
          <Code2 size={16} className="ide-workspace-icon" aria-hidden="true" />
          <span className="ide-workspace-name">bruno-portfolio</span>
        </div>
      </div>

      <div className="ide-titlebar-search" ref={containerRef}>
        <div className="ide-search-input-wrap">
          <Search size={14} className="ide-search-icon" aria-hidden="true" />
          <input
            type="text"
            className="ide-search-input"
            placeholder="Pesquisar arquivos em bruno-portfolio..."
            aria-label="Pesquisar arquivos"
            aria-expanded={aberto}
            aria-autocomplete="list"
            value={busca}
            onFocus={() => setAberto(true)}
            onChange={(e) => {
              setBusca(e.target.value);
              setIndiceSelecionado(0);
              setAberto(true);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        {aberto && (
          <div className="ide-quick-open" role="listbox" aria-label="Arquivos">
            {resultados.length === 0 ? (
              <div className="ide-quick-open-empty">
                Nenhum arquivo encontrado
              </div>
            ) : (
              resultados.map((arq, index) => (
                <button
                  key={arq.caminho}
                  type="button"
                  role="option"
                  aria-selected={index === indiceSelecionado}
                  className={`ide-quick-open-item ${
                    index === indiceSelecionado ? "is-highlighted" : ""
                  }`}
                  onClick={() => selecionarArquivo(arq.caminho)}
                  onMouseEnter={() => setIndiceSelecionado(index)}
                >
                  <FileIcon
                    tipo="arquivo"
                    extensao={arq.extensao}
                    nome={arq.nome}
                    size={15}
                  />
                  <span className="ide-quick-open-name">{arq.nome}</span>
                  <span className="ide-quick-open-path">{arq.caminho}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="ide-titlebar-right">
        <button
          type="button"
          className={`ide-icon-btn ${terminalVisivel ? "is-active" : ""}`}
          onClick={onAlternarTerminal}
          aria-label={
            terminalVisivel ? "Ocultar terminal" : "Exibir terminal"
          }
          aria-expanded={terminalVisivel}
          title="Alternar Terminal"
        >
          <TerminalSquare size={17} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

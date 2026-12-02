import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { todosArquivos } from "../../db/FileSystem";
import { FileIcon } from "./FileIcon";

interface SearchPanelProps {
  readonly caminhoAtivo: string | null;
  readonly onAbrirArquivo: (caminho: string) => void;
}

export function SearchPanel({
  caminhoAtivo,
  onAbrirArquivo,
}: SearchPanelProps) {
  const [termo, setTermo] = useState("");

  const resultados = useMemo(() => {
    const query = termo.trim().toLowerCase();
    if (!query) return [];

    return todosArquivos
      .map((arquivo) => {
        const matchNome = arquivo.caminho.toLowerCase().includes(query);
        const linhas = arquivo.conteudoBruto.split("\n");
        const linhaMatch = linhas.find((l) =>
          l.toLowerCase().includes(query)
        );
        if (!matchNome && !linhaMatch) return null;
        return {
          arquivo,
          trecho: linhaMatch ? linhaMatch.trim() : arquivo.caminho,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [termo]);

  return (
    <div className="ide-sidebar-content">
      <div className="ide-sidebar-header">
        <span>PESQUISAR</span>
      </div>
      <div className="ide-search-panel">
        <div className="ide-search-panel-box">
          <Search size={14} className="ide-search-icon" aria-hidden="true" />
          <input
            type="text"
            className="ide-search-panel-input"
            placeholder="Buscar tecnologia, projeto, empresa..."
            aria-label="Pesquisar conteúdo no portfólio"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />
        </div>

        {termo.trim() === "" ? (
          <p className="ide-search-hint">
            Digite para buscar em arquivos, tecnologias, experiências ou
            projetos (ex.: React, Django, Gralharia).
          </p>
        ) : resultados.length === 0 ? (
          <p className="ide-search-hint">Nenhum resultado encontrado.</p>
        ) : (
          <div className="ide-search-results" role="list">
            {resultados.map(({ arquivo, trecho }) => (
              <button
                key={arquivo.caminho}
                type="button"
                role="listitem"
                className={`ide-search-result ${
                  caminhoAtivo === arquivo.caminho ? "is-selected" : ""
                }`}
                onClick={() => onAbrirArquivo(arquivo.caminho)}
              >
                <div className="ide-search-result-file">
                  <FileIcon
                    tipo="arquivo"
                    extensao={arquivo.extensao}
                    nome={arquivo.nome}
                    size={14}
                  />
                  <span>{arquivo.caminho}</span>
                </div>
                <span className="ide-search-result-snippet">{trecho}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

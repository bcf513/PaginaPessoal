import { useRef } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { arvoreArquivos } from "../../db/FileSystem";
import { NoSistemaArquivos } from "../../types/FileSystem";
import { FileIcon } from "./FileIcon";

interface ExplorerProps {
  readonly caminhoAtivo: string | null;
  readonly diretoriosExpandidos: Record<string, boolean>;
  readonly onAlternarDiretorio: (caminho: string) => void;
  readonly onAbrirArquivo: (caminho: string) => void;
}

interface TreeNodeProps {
  readonly no: NoSistemaArquivos;
  readonly nivel: number;
  readonly caminhoAtivo: string | null;
  readonly diretoriosExpandidos: Record<string, boolean>;
  readonly onAlternarDiretorio: (caminho: string) => void;
  readonly onAbrirArquivo: (caminho: string) => void;
}

function TreeNode({
  no,
  nivel,
  caminhoAtivo,
  diretoriosExpandidos,
  onAlternarDiretorio,
  onAbrirArquivo,
}: TreeNodeProps) {
  const paddingLeft = 12 + nivel * 14;

  if (no.tipo === "diretorio") {
    const expandido = Boolean(diretoriosExpandidos[no.caminho]);

    return (
      <div role="none">
        <button
          type="button"
          role="treeitem"
          aria-expanded={expandido}
          data-tree-item="true"
          className="ide-tree-item ide-tree-dir"
          style={{ paddingLeft }}
          onClick={() => onAlternarDiretorio(no.caminho)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" && !expandido) {
              e.preventDefault();
              onAlternarDiretorio(no.caminho);
            } else if (e.key === "ArrowLeft" && expandido) {
              e.preventDefault();
              onAlternarDiretorio(no.caminho);
            }
          }}
        >
          {expandido ? (
            <ChevronDown size={15} className="ide-chevron" aria-hidden="true" />
          ) : (
            <ChevronRight size={15} className="ide-chevron" aria-hidden="true" />
          )}
          <FileIcon tipo="diretorio" aberto={expandido} size={16} />
          <span className="ide-tree-label">{no.nome}</span>
        </button>

        {expandido && (
          <div role="group">
            {no.filhos.map((filho) => (
              <TreeNode
                key={filho.id}
                no={filho}
                nivel={nivel + 1}
                caminhoAtivo={caminhoAtivo}
                diretoriosExpandidos={diretoriosExpandidos}
                onAlternarDiretorio={onAlternarDiretorio}
                onAbrirArquivo={onAbrirArquivo}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const selecionado = caminhoAtivo === no.caminho;

  return (
    <button
      type="button"
      role="treeitem"
      aria-selected={selecionado}
      data-tree-item="true"
      className={`ide-tree-item ide-tree-file ${
        selecionado ? "is-selected" : ""
      }`}
      style={{ paddingLeft: paddingLeft + 18 }}
      onClick={() => onAbrirArquivo(no.caminho)}
    >
      <FileIcon
        tipo="arquivo"
        extensao={no.extensao}
        nome={no.nome}
        size={16}
      />
      <span className="ide-tree-label">{no.nome}</span>
    </button>
  );
}

export function Explorer({
  caminhoAtivo,
  diretoriosExpandidos,
  onAlternarDiretorio,
  onAbrirArquivo,
}: ExplorerProps) {
  const treeRef = useRef<HTMLDivElement>(null);

  function handleTreeKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const container = treeRef.current;
    if (!container) return;

    const itens = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[data-tree-item="true"]')
    );
    const ativo = document.activeElement as HTMLButtonElement | null;
    const indexAtual = ativo ? itens.indexOf(ativo) : -1;
    if (indexAtual === -1) return;

    e.preventDefault();
    const proximo =
      e.key === "ArrowDown"
        ? (indexAtual + 1) % itens.length
        : (indexAtual - 1 + itens.length) % itens.length;
    itens[proximo]?.focus();
  }

  return (
    <div className="ide-sidebar-content">
      <div className="ide-sidebar-header">
        <span>EXPLORER</span>
      </div>
      <div
        ref={treeRef}
        className="ide-tree"
        role="tree"
        aria-label="Arquivos do portfólio"
        onKeyDown={handleTreeKeyDown}
      >
        <div className="ide-tree-root-label">{arvoreArquivos.nome}</div>
        {arvoreArquivos.filhos.map((no) => (
          <TreeNode
            key={no.id}
            no={no}
            nivel={0}
            caminhoAtivo={caminhoAtivo}
            diretoriosExpandidos={diretoriosExpandidos}
            onAlternarDiretorio={onAlternarDiretorio}
            onAbrirArquivo={onAbrirArquivo}
          />
        ))}
      </div>
    </div>
  );
}

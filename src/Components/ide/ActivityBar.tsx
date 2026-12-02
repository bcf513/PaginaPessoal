import { Files, Search, User } from "lucide-react";
import { PainelSidebar } from "../../features/ide/useIdeState";

interface ActivityBarProps {
  readonly sidebarVisivel: boolean;
  readonly painelSidebar: PainelSidebar;
  readonly caminhoAtivo: string | null;
  readonly onAlternarPainel: (painel: PainelSidebar) => void;
  readonly onAbrirSobre: () => void;
}

export function ActivityBar({
  sidebarVisivel,
  painelSidebar,
  caminhoAtivo,
  onAlternarPainel,
  onAbrirSobre,
}: ActivityBarProps) {
  const explorerAtivo = sidebarVisivel && painelSidebar === "explorer";
  const searchAtivo = sidebarVisivel && painelSidebar === "search";
  const sobreAtivo = caminhoAtivo === "about.md";

  return (
    <aside className="ide-activitybar" aria-label="Barra de ferramentas">
      <div className="ide-activitybar-group">
        <button
          type="button"
          className={`ide-activity-btn ${explorerAtivo ? "is-active" : ""}`}
          onClick={() => onAlternarPainel("explorer")}
          aria-label="Explorer"
          aria-pressed={explorerAtivo}
          title="Explorer"
        >
          <Files size={22} aria-hidden="true" />
        </button>

        <button
          type="button"
          className={`ide-activity-btn ${searchAtivo ? "is-active" : ""}`}
          onClick={() => onAlternarPainel("search")}
          aria-label="Pesquisar no portfólio"
          aria-pressed={searchAtivo}
          title="Pesquisar"
        >
          <Search size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="ide-activitybar-group">
        <button
          type="button"
          className={`ide-activity-btn ${sobreAtivo ? "is-active" : ""}`}
          onClick={onAbrirSobre}
          aria-label="Sobre mim (about.md)"
          title="Sobre mim (about.md)"
        >
          <User size={22} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

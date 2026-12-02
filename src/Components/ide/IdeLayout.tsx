import { useIdeState } from "../../features/ide/useIdeState";
import { ActivityBar } from "./ActivityBar";
import { Editor } from "./Editor";
import { EditorTabs } from "./EditorTabs";
import { Explorer } from "./Explorer";
import { SearchPanel } from "./SearchPanel";
import { StatusBar } from "./StatusBar";
import { TitleBar } from "./TitleBar";
import "./IdeLayout.css";

export function IdeLayout() {
  const ide = useIdeState();

  return (
    <div className="ide-shell">
      <TitleBar
        sidebarVisivel={ide.sidebarVisivel}
        terminalVisivel={ide.terminalVisivel}
        onAlternarSidebar={() => ide.alternarSidebar()}
        onAlternarTerminal={ide.alternarTerminal}
        onAbrirArquivo={ide.abrirArquivo}
      />

      <div className="ide-workspace">
        <ActivityBar
          sidebarVisivel={ide.sidebarVisivel}
          painelSidebar={ide.painelSidebar}
          caminhoAtivo={ide.caminhoAtivo}
          onAlternarPainel={(painel) => ide.alternarSidebar(painel)}
          onAbrirSobre={() => ide.abrirArquivo("about.md")}
        />

        {ide.sidebarVisivel && (
          <>
            <div
              className="ide-sidebar-backdrop"
              onClick={() => ide.definirSidebarVisivel(false)}
              aria-hidden="true"
            />
            <aside className="ide-sidebar" aria-label="Painel lateral">
              {ide.painelSidebar === "explorer" ? (
                <Explorer
                  caminhoAtivo={ide.caminhoAtivo}
                  diretoriosExpandidos={ide.diretoriosExpandidos}
                  onAlternarDiretorio={ide.alternarDiretorio}
                  onAbrirArquivo={ide.abrirArquivo}
                />
              ) : (
                <SearchPanel
                  caminhoAtivo={ide.caminhoAtivo}
                  onAbrirArquivo={ide.abrirArquivo}
                />
              )}
            </aside>
          </>
        )}

        <main className="ide-main">
          <EditorTabs
            abas={ide.abasAbertas}
            caminhoAtivo={ide.caminhoAtivo}
            onSelecionarAba={ide.selecionarAba}
            onFecharAba={ide.fecharAba}
          />

          <Editor
            arquivo={ide.arquivoAtivo}
            modoVisualizacao={ide.modoVisualizacao}
            onAlternarModo={ide.alternarModoVisualizacao}
            onAbrirArquivo={ide.abrirArquivo}
            onAlternarTerminal={ide.alternarTerminal}
            onReabrirReadme={ide.reabrirReadme}
          />

          {ide.terminalVisivel && (
            <section className="ide-terminal-panel" aria-label="Terminal">
              <div className="ide-terminal-header">
                <span>TERMINAL</span>
                <button
                  type="button"
                  className="ide-terminal-close"
                  onClick={ide.alternarTerminal}
                  aria-label="Fechar terminal"
                >
                  ×
                </button>
              </div>
              <div className="ide-terminal-placeholder">
                Painel de terminal reservado — comandos interativos serão
                adicionados na Fase 5.
              </div>
            </section>
          )}
        </main>
      </div>

      <StatusBar
        arquivoAtivo={ide.arquivoAtivo}
        terminalVisivel={ide.terminalVisivel}
        onAlternarTerminal={ide.alternarTerminal}
      />
    </div>
  );
}

export default IdeLayout;

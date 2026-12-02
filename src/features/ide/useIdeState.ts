import { useCallback, useMemo, useState } from "react";
import {
  arquivoReadme,
  buscarArquivoPorCaminho,
  todosArquivos,
} from "../../db/FileSystem";
import { ArquivoVirtual } from "../../types/FileSystem";

export type PainelSidebar = "explorer" | "search";
export type ModoVisualizacao = "preview" | "code";

export interface IdeState {
  abasAbertas: ArquivoVirtual[];
  arquivoAtivo: ArquivoVirtual | null;
  caminhoAtivo: string | null;
  diretoriosExpandidos: Record<string, boolean>;
  sidebarVisivel: boolean;
  painelSidebar: PainelSidebar;
  terminalVisivel: boolean;
  modoVisualizacao: ModoVisualizacao;
  abrirArquivo: (caminho: string) => void;
  fecharAba: (caminho: string) => void;
  selecionarAba: (caminho: string) => void;
  alternarDiretorio: (caminho: string) => void;
  alternarSidebar: (painel?: PainelSidebar) => void;
  definirSidebarVisivel: (visivel: boolean) => void;
  alternarModoVisualizacao: (caminho: string, modo: ModoVisualizacao) => void;
  alternarTerminal: () => void;
  reabrirReadme: () => void;
}

const DIRETORIOS_INICIAIS: Record<string, boolean> = {
  "": true,
  experience: true,
  projects: true,
  education: true,
  skills: true,
};

function obterLarguraInicialSidebar(): boolean {
  if (typeof window === "undefined") return true;
  return window.innerWidth > 768;
}

export function useIdeState(): IdeState {
  const [abasAbertas, setAbasAbertas] = useState<ArquivoVirtual[]>([
    arquivoReadme,
  ]);
  const [caminhoAtivo, setCaminhoAtivo] = useState<string | null>(
    arquivoReadme.caminho
  );
  const [diretoriosExpandidos, setDiretoriosExpandidos] = useState<
    Record<string, boolean>
  >(DIRETORIOS_INICIAIS);
  const [sidebarVisivel, setSidebarVisivel] = useState<boolean>(
    obterLarguraInicialSidebar
  );
  const [painelSidebar, setPainelSidebar] = useState<PainelSidebar>("explorer");
  const [terminalVisivel, setTerminalVisivel] = useState<boolean>(false);
  const [modosPorArquivo, setModosPorArquivo] = useState<
    Record<string, ModoVisualizacao>
  >({});

  const arquivoAtivo = useMemo(() => {
    if (!caminhoAtivo) return null;
    return (
      abasAbertas.find((aba) => aba.caminho === caminhoAtivo) ??
      todosArquivos.find((arq) => arq.caminho === caminhoAtivo) ??
      null
    );
  }, [abasAbertas, caminhoAtivo]);

  const abrirArquivo = useCallback((caminho: string) => {
    const arquivo = buscarArquivoPorCaminho(caminho);
    if (!arquivo) return;

    setAbasAbertas((prev) => {
      if (prev.some((aba) => aba.caminho === arquivo.caminho)) {
        return prev;
      }
      return [...prev, arquivo];
    });
    setCaminhoAtivo(arquivo.caminho);

    // Garante que o diretório pai esteja expandido no Explorer
    const partes = arquivo.caminho.split("/");
    if (partes.length > 1) {
      const dirPai = partes.slice(0, -1).join("/");
      setDiretoriosExpandidos((prev) => ({ ...prev, [dirPai]: true }));
    }

    // Em telas mobile, fecha o drawer lateral após abrir o arquivo
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      setSidebarVisivel(false);
    }
  }, []);

  const fecharAba = useCallback(
    (caminho: string) => {
      setAbasAbertas((prev) => {
        const index = prev.findIndex((aba) => aba.caminho === caminho);
        if (index === -1) return prev;

        const novasAbas = prev.filter((aba) => aba.caminho !== caminho);

        if (caminhoAtivo === caminho) {
          if (novasAbas.length === 0) {
            setCaminhoAtivo(null);
          } else {
            const proximoIndex = Math.min(index, novasAbas.length - 1);
            setCaminhoAtivo(novasAbas[proximoIndex].caminho);
          }
        }

        return novasAbas;
      });
    },
    [caminhoAtivo]
  );

  const selecionarAba = useCallback((caminho: string) => {
    setCaminhoAtivo(caminho);
  }, []);

  const alternarDiretorio = useCallback((caminho: string) => {
    setDiretoriosExpandidos((prev) => ({
      ...prev,
      [caminho]: !prev[caminho],
    }));
  }, []);

  const alternarSidebar = useCallback(
    (painel?: PainelSidebar) => {
      if (!painel) {
        setSidebarVisivel((prev) => !prev);
        return;
      }
      if (sidebarVisivel && painelSidebar === painel) {
        setSidebarVisivel(false);
      } else {
        setPainelSidebar(painel);
        setSidebarVisivel(true);
      }
    },
    [painelSidebar, sidebarVisivel]
  );

  const alternarModoVisualizacao = useCallback(
    (caminho: string, modo: ModoVisualizacao) => {
      setModosPorArquivo((prev) => ({
        ...prev,
        [caminho]: modo,
      }));
    },
    []
  );

  const alternarTerminal = useCallback(() => {
    setTerminalVisivel((prev) => !prev);
  }, []);

  const reabrirReadme = useCallback(() => {
    abrirArquivo(arquivoReadme.caminho);
  }, [abrirArquivo]);

  const modoVisualizacao: ModoVisualizacao = arquivoAtivo
    ? modosPorArquivo[arquivoAtivo.caminho] ?? "preview"
    : "preview";

  return {
    abasAbertas,
    arquivoAtivo,
    caminhoAtivo,
    diretoriosExpandidos,
    sidebarVisivel,
    painelSidebar,
    terminalVisivel,
    modoVisualizacao,
    abrirArquivo,
    fecharAba,
    selecionarAba,
    alternarDiretorio,
    alternarSidebar,
    definirSidebarVisivel: setSidebarVisivel,
    alternarModoVisualizacao,
    alternarTerminal,
    reabrirReadme,
  };
}

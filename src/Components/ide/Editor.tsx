import { Fragment } from "react";
import { ChevronRight, Code2, Eye, FileText } from "lucide-react";
import { ModoVisualizacao } from "../../features/ide/useIdeState";
import { ArquivoVirtual } from "../../types/FileSystem";
import { CodeView } from "../views/CodeView";
import { ContactPreview } from "../views/ContactPreview";
import { EducationPreview } from "../views/EducationPreview";
import { ExperiencePreview } from "../views/ExperiencePreview";
import { MarkdownView } from "../views/MarkdownView";
import { PackagePreview } from "../views/PackagePreview";
import { ProjectPreview } from "../views/ProjectPreview";
import { ReadmeView } from "../views/ReadmeView";
import { SkillsPreview } from "../views/SkillsPreview";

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

  function renderizarPreview(alvo: ArquivoVirtual): JSX.Element {
    const { dados, caminho } = alvo;

    switch (dados.kind) {
      case "readme":
        return (
          <ReadmeView
            sobre={dados.data}
            onAbrirArquivo={onAbrirArquivo}
            onAlternarTerminal={onAlternarTerminal}
          />
        );
      case "about":
        return (
          <MarkdownView sobre={dados.data} onAbrirArquivo={onAbrirArquivo} />
        );
      case "experience":
        return <ExperiencePreview experiencia={dados.data} caminho={caminho} />;
      case "project":
        return (
          <ProjectPreview
            projeto={dados.data}
            caminho={caminho}
            destaque={dados.destaque}
          />
        );
      case "academic":
        return (
          <EducationPreview
            kind="academic"
            cursos={dados.data}
            caminho={caminho}
          />
        );
      case "courses":
        return (
          <EducationPreview
            kind="courses"
            cursos={dados.data}
            caminho={caminho}
          />
        );
      case "languages":
        return (
          <EducationPreview
            kind="languages"
            idiomas={dados.data}
            caminho={caminho}
          />
        );
      case "skills":
        return <SkillsPreview categoria={dados.data} caminho={caminho} />;
      case "contact":
        return <ContactPreview contatos={dados.data} caminho={caminho} />;
      case "package":
        return <PackagePreview dados={dados.data} caminho={caminho} />;
    }
  }

  const partesCaminho = arquivo.caminho.split("/");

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
          <CodeView
            conteudo={arquivo.conteudoBruto}
            extensao={arquivo.extensao}
          />
        ) : (
          renderizarPreview(arquivo)
        )}
      </div>
    </section>
  );
}

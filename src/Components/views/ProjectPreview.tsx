import { Calendar, ExternalLink, Sparkles } from "lucide-react";
import Projeto from "../../types/Projeto";
import Descricao from "../Descricao/Descricao";

interface ProjectPreviewProps {
  readonly projeto: Projeto;
  readonly caminho: string;
  readonly destaque?: boolean;
}

export function ProjectPreview({
  projeto,
  caminho,
  destaque = false,
}: ProjectPreviewProps) {
  const { dataInicio, dataFim, habilidades, descricao, link } = projeto;

  return (
    <article
      className={`view-markdown ${destaque ? "view-project-featured" : ""}`}
    >
      <header
        className={`view-doc-header ${
          destaque ? "view-featured-banner" : ""
        }`}
      >
        <div className="view-doc-badges">
          <span className="view-doc-path">{caminho}</span>
          {destaque && (
            <span className="view-featured-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>Projeto em destaque</span>
            </span>
          )}
        </div>

        <h1>{projeto.projeto}</h1>

        {dataInicio && (
          <p className="view-period">
            <Calendar size={14} aria-hidden="true" />
            <span>
              {dataInicio}
              {dataFim ? ` — ${dataFim}` : ""}
            </span>
          </p>
        )}
      </header>

      <section className="view-card">
        <h2>Tecnologias e habilidades</h2>
        <div className="view-tags-row">
          {habilidades.map((hab) => (
            <span key={hab} className="view-tag">
              {hab}
            </span>
          ))}
        </div>
      </section>

      <section className="view-card">
        <h2>Sobre o projeto</h2>
        <div className="view-descricao-wrap">
          <Descricao texto={descricao} />
        </div>
      </section>

      {link && (
        <section className="view-card">
          <h2>Link externo</h2>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="view-external-link"
          >
            <span>{link}</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </section>
      )}
    </article>
  );
}

export default ProjectPreview;

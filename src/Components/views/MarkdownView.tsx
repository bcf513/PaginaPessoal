import { Briefcase, Code2, Mail, MapPin, Target } from "lucide-react";
import experienciasProfissionais from "../../db/ExperienciaProfissional";
import Sobre from "../../types/Sobre";
import { calcularTempoDeExperiencia } from "../../utils/formatacao";

interface MarkdownViewProps {
  readonly sobre: Sobre;
  readonly onAbrirArquivo: (caminho: string) => void;
}

export function MarkdownView({ sobre, onAbrirArquivo }: MarkdownViewProps) {
  const tempoExperiencia = calcularTempoDeExperiencia(
    experienciasProfissionais
  );

  return (
    <article className="view-markdown view-about">
      <header className="view-doc-header">
        <span className="view-doc-path">about.md</span>
        <h1>Sobre mim</h1>
        <p className="view-doc-subtitle">
          <strong>{sobre.nome}</strong> — {sobre.cargo}
        </p>
        <p className="readme-location">
          <MapPin size={15} aria-hidden="true" />
          <span>{sobre.localizacao}</span>
        </p>
      </header>

      <section className="view-card">
        <h2>Trajetória profissional</h2>
        <p className="view-paragraph">
          Atuo profissionalmente com cerca de{" "}
          <strong>{tempoExperiencia}</strong> de experiência em desenvolvimento
          de software, somados a mais de{" "}
          <strong>{sobre.anosEletronica} anos</strong> de atuação prévia em
          assistência técnica em eletrônica.
        </p>
        <ul className="view-bullet-list">
          {sobre.trajetoria.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="view-card">
        <h2 className="view-heading-with-icon">
          <Target size={18} aria-hidden="true" />
          <span>Objetivo de carreira</span>
        </h2>
        <p className="view-paragraph">{sobre.objetivo}</p>
      </section>

      <section className="view-card">
        <h2>Tecnologias principais</h2>
        <div className="view-tags-row">
          {sobre.tecnologiasPrincipais.map((tec) => (
            <span key={tec} className="view-tag">
              {tec}
            </span>
          ))}
        </div>
      </section>

      <div className="view-actions-row">
        <button
          type="button"
          className="view-action-btn"
          onClick={() => onAbrirArquivo("experience/iceberg-security.json")}
        >
          <Briefcase size={15} aria-hidden="true" />
          <span>Ver experiências</span>
        </button>
        <button
          type="button"
          className="view-action-btn"
          onClick={() => onAbrirArquivo("projects/gralharia.json")}
        >
          <Code2 size={15} aria-hidden="true" />
          <span>Ver projetos</span>
        </button>
        <button
          type="button"
          className="view-action-btn"
          onClick={() => onAbrirArquivo("contact.json")}
        >
          <Mail size={15} aria-hidden="true" />
          <span>Entrar em contato</span>
        </button>
      </div>
    </article>
  );
}

export default MarkdownView;

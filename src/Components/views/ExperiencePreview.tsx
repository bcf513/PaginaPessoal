import { Briefcase, Calendar, Cpu } from "lucide-react";
import ExperienciaProfissional from "../../types/ExperienciaProfissional";
import { formatarDataExperiencia } from "../../utils/formatacao";
import Descricao from "../Descricao/Descricao";

interface ExperiencePreviewProps {
  readonly experiencia: ExperienciaProfissional;
  readonly caminho: string;
}

export function ExperiencePreview({
  experiencia,
  caminho,
}: ExperiencePreviewProps) {
  const {
    empresa,
    funcao,
    dataInicio,
    dataFim,
    descricao,
    desenvolvedor,
    tecnologias,
  } = experiencia;

  const inicioFormatado = formatarDataExperiencia(
    dataInicio,
    dataInicio,
    dataFim,
  );
  const fimFormatado = dataFim
    ? formatarDataExperiencia(dataFim, dataInicio, dataFim)
    : "Atual";

  return (
    <article className="view-markdown">
      <header className="view-doc-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <h1>{funcao}</h1>
          <div className="view-doc-badges">
            <span
              className={`view-area-badge ${
                desenvolvedor ? "is-dev" : "is-tech"
              }`}
            >
              {desenvolvedor ? (
                <>
                  <Briefcase size={13} aria-hidden="true" />
                  <span>Desenvolvimento de Software</span>
                </>
              ) : (
                <>
                  <Cpu size={13} aria-hidden="true" />
                  <span>Eletrônica</span>
                </>
              )}
            </span>
          </div>
        </div>

        <p className="view-doc-subtitle">{empresa}</p>
        <p className="view-period">
          <Calendar size={14} aria-hidden="true" />
          <span>
            {inicioFormatado} — {fimFormatado}
          </span>
        </p>
      </header>

      {tecnologias && tecnologias.length > 0 && (
        <section className="view-card">
          <h2>Tecnologias utilizadas</h2>
          <div className="view-tags-row">
            {tecnologias.map((tec) => (
              <span key={tec} className="view-tag">
                {tec}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="view-card">
        <h2>Atividades e responsabilidades</h2>
        <div className="view-descricao-wrap">
          <Descricao texto={descricao} />
        </div>
      </section>
    </article>
  );
}

export default ExperiencePreview;

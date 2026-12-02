import { BookOpen, GraduationCap, Languages } from "lucide-react";
import Curso from "../../types/Curso";
import Idioma from "../../types/Idioma";

type EducationPreviewProps =
  | {
      readonly kind: "academic" | "courses";
      readonly cursos: Curso[];
      readonly caminho: string;
    }
  | {
      readonly kind: "languages";
      readonly idiomas: Idioma[];
      readonly caminho: string;
    };

export function EducationPreview(props: EducationPreviewProps) {
  if (props.kind === "languages") {
    return (
      <article className="view-markdown">
        <header className="view-doc-header">
          <span className="view-doc-path">{props.caminho}</span>
          <h1 className="view-heading-with-icon">
            <Languages size={24} aria-hidden="true" />
            <span>Idiomas</span>
          </h1>
        </header>

        <div className="view-cards-grid">
          {props.idiomas.map((item) => (
            <div key={item.idioma} className="view-card">
              <strong className="view-card-title">{item.idioma}</strong>
              <span className="view-tag">{item.nivel}</span>
            </div>
          ))}
        </div>
      </article>
    );
  }

  const ehAcademico = props.kind === "academic";

  return (
    <article className="view-markdown">
      <header className="view-doc-header">
        <span className="view-doc-path">{props.caminho}</span>
        <h1 className="view-heading-with-icon">
          {ehAcademico ? (
            <GraduationCap size={24} aria-hidden="true" />
          ) : (
            <BookOpen size={24} aria-hidden="true" />
          )}
          <span>
            {ehAcademico ? "Formação Acadêmica" : "Cursos Complementares"}
          </span>
        </h1>
      </header>

      <div className="view-stack">
        {props.cursos.map((curso, idx) => (
          <section key={`${curso.instituicao}-${idx}`} className="view-card">
            <div className="view-card-header-row">
              <h2>{curso.instituicao}</h2>
              {curso.data && <span className="view-period-pill">{curso.data}</span>}
            </div>
            <ul className="view-bullet-list">
              {curso.cursos.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}

export default EducationPreview;

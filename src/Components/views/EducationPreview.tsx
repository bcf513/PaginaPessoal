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

interface CursoComData {
  nome: string;
  data?: string;
}

interface InstituicaoAgrupada {
  instituicao: string;
  cursos: CursoComData[];
}

export function EducationPreview(props: EducationPreviewProps) {
  if (props.kind === "languages") {
    return (
      <article className="view-markdown">
        <header className="view-doc-header">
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

  // Agrupa por instituição mantendo a data específica de cada curso
  const cursosAgrupados = Object.values(
    props.cursos.reduce<Record<string, InstituicaoAgrupada>>((acc, item) => {
      const chave = item.instituicao.trim();

      if (!acc[chave]) {
        acc[chave] = {
          instituicao: chave,
          cursos: [],
        };
      }

      item.cursos.forEach((nomeCurso) => {
        const jaExiste = acc[chave].cursos.some(
          (c) => c.nome === nomeCurso && c.data === item.data,
        );

        if (!jaExiste) {
          acc[chave].cursos.push({
            nome: nomeCurso,
            data: item.data,
          });
        }
      });

      return acc;
    }, {}),
  );

  return (
    <article className="view-markdown">
      <header className="view-doc-header">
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
        {cursosAgrupados.map((grupo) => (
          <section key={grupo.instituicao} className="view-card">
            <div className="view-card-header-row">
              <h2>{grupo.instituicao}</h2>
            </div>

            <ul className="view-bullet-list">
              {grupo.cursos.map((curso, idx) => (
                <li
                  key={`${curso.nome}-${idx}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    width: "100%",
                  }}
                >
                  <span>{curso.nome}</span>
                  {curso.data && (
                    <span
                      className="view-period-pill"
                      style={{ height: "fit-content", flexShrink: 0 }}
                    >
                      {curso.data}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}

export default EducationPreview;

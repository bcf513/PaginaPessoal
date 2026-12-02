import { Wrench } from "lucide-react";
import CategoriaHabilidade from "../../types/Skill";

interface SkillsPreviewProps {
  readonly categoria: CategoriaHabilidade;
  readonly caminho: string;
}

export function SkillsPreview({ categoria, caminho }: SkillsPreviewProps) {
  return (
    <article className="view-markdown">
      <header className="view-doc-header">
        <span className="view-doc-path">{caminho}</span>
        <h1 className="view-heading-with-icon">
          <Wrench size={22} aria-hidden="true" />
          <span>{categoria.categoria}</span>
        </h1>
      </header>

      <section className="view-card">
        <h2>Tecnologias e ferramentas</h2>
        <div className="view-tags-row">
          {categoria.tecnologias.map((tec) => (
            <span key={tec} className="view-tag">
              {tec}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}

export default SkillsPreview;

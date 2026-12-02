import { Package } from "lucide-react";

interface PackagePreviewProps {
  readonly dados: Record<string, unknown>;
  readonly caminho: string;
}

export function PackagePreview({ dados, caminho }: PackagePreviewProps) {
  const nome = String(dados.name ?? "paginapessoal");
  const descricao = String(dados.description ?? "");
  const stack = (dados.stack as Record<string, unknown> | undefined) ?? {};

  return (
    <article className="view-markdown">
      <header className="view-doc-header">
        <span className="view-doc-path">{caminho}</span>
        <h1 className="view-heading-with-icon">
          <Package size={22} aria-hidden="true" />
          <span>{nome}</span>
        </h1>
        {descricao && <p className="view-doc-subtitle">{descricao}</p>}
      </header>

      <section className="view-card">
        <h2>Identidade técnica</h2>
        <div className="view-kv-list">
          {Object.entries(stack).map(([chave, valor]) => (
            <div key={chave} className="view-kv-row">
              <span className="view-kv-key">{chave}</span>
              <span className="view-kv-val">
                {Array.isArray(valor) ? valor.join(", ") : String(valor)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

export default PackagePreview;

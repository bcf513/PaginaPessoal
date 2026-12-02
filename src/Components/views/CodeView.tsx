import { Fragment } from "react";
import { ExtensaoArquivo } from "../../types/FileSystem";

interface CodeViewProps {
  readonly conteudo: string;
  readonly extensao: ExtensaoArquivo;
}

function renderizarLinhaJson(linha: string): JSX.Element {
  // Captura opcionalmente chave JSON, pontuação, strings, booleanos/null e números
  const tokens = linha.split(
    /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?)/g
  );

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('"')) {
          const restante = tokens.slice(idx + 1).join("");
          const ehChave = /^\s*:/.test(restante);
          return (
            <span
              key={idx}
              className={ehChave ? "tok-json-key" : "tok-json-string"}
            >
              {token}
            </span>
          );
        }
        if (/^(true|false|null)$/.test(token)) {
          return (
            <span key={idx} className="tok-json-keyword">
              {token}
            </span>
          );
        }
        if (/^-?\d+(?:\.\d+)?$/.test(token)) {
          return (
            <span key={idx} className="tok-json-number">
              {token}
            </span>
          );
        }
        return (
          <span key={idx} className="tok-json-punct">
            {token}
          </span>
        );
      })}
    </>
  );
}

function renderizarLinhaMarkdown(linha: string): JSX.Element {
  if (/^#{1,6}\s/.test(linha)) {
    return <span className="tok-md-heading">{linha}</span>;
  }
  if (/^\s*-\s/.test(linha)) {
    const match = linha.match(/^(\s*-\s)(.*)$/);
    if (match) {
      return (
        <>
          <span className="tok-md-bullet">{match[1]}</span>
          <span>{match[2]}</span>
        </>
      );
    }
  }

  const partes = linha.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {partes.map((parte, idx) =>
        parte.startsWith("**") && parte.endsWith("**") ? (
          <span key={idx} className="tok-md-bold">
            {parte}
          </span>
        ) : (
          <Fragment key={idx}>{parte}</Fragment>
        )
      )}
    </>
  );
}

export function CodeView({ conteudo, extensao }: CodeViewProps) {
  const linhas = conteudo.split("\n");

  return (
    <div className="ide-code-view" role="region" aria-label="Código fonte">
      {linhas.map((linha, idx) => (
        <div key={idx} className="ide-code-line">
          <span className="ide-line-number">{idx + 1}</span>
          <span className="ide-line-content">
            {linha === ""
              ? " "
              : extensao === "json"
                ? renderizarLinhaJson(linha)
                : renderizarLinhaMarkdown(linha)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default CodeView;

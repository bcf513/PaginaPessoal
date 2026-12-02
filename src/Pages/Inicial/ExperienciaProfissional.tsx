import { ReactComponent as WorkIcon } from "../../assets/svg/icons/work.svg";
import experienciasProfissionais from "../../db/ExperienciaProfissional";
import TypeExperienciaProfissional from "../../types/ExperienciaProfissional";
import Descricao from "../../Components/Descricao/Descricao";
import { formatarDataExperiencia } from "../../utils/formatacao";

function Experiencia({
  experiencia,
}: Readonly<{ experiencia: TypeExperienciaProfissional }>) {
  const { dataInicio, dataFim, funcao, empresa, descricao } = experiencia;

  return (
    <div className="curso">
      <div className="container-data">
        <p className="data-curso">
          {formatarDataExperiencia(dataInicio, dataInicio, dataFim)}
        </p>
        {dataFim && (
          <>
            <p className="data-curso data-curso-separator"> - </p>
            <p className="data-curso">
              {formatarDataExperiencia(dataFim, dataInicio, dataFim)}
            </p>
          </>
        )}
      </div>
      <div className="nome-descricao-curso">
        <p className="nome-instituicao">{empresa}</p>
        <p className="nome-curso">
          <strong>{funcao}</strong>
        </p>
        {experiencia.tecnologias && (
          <div className="ferramentas">
            {experiencia.tecnologias.map((tecnologia, index) => (
              <p key={index} className="tag-ferramenta">
                {tecnologia}
              </p>
            ))}
          </div>
        )}

        <Descricao texto={descricao} />
      </div>
    </div>
  );
}

function ExperienciaProfissional() {
  return (
    <div
      id="experiencia-profissional"
      className="secao experiencia-profissional background"
    >
      <div className="subsecao">
        <div className="icone-e-texto">
          <WorkIcon />
          <h2>Experiência Profissional</h2>
        </div>
        <div className="lista-cursos">
          {experienciasProfissionais.map((experiencia, index) => (
            <div key={index}>
              <Experiencia experiencia={experiencia} />
              {index !== experienciasProfissionais.length - 1 && (
                <div className="divider-container">
                  <hr />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExperienciaProfissional;

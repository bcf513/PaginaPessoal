import Foto from "../../assets/images/Minha_Foto.png";
import "./Introducao.modules.css";
import experienciasProfissionais from "../../db/ExperienciaProfissional";
import sobre from "../../db/Sobre";
import { calcularTempoDeExperiencia } from "../../utils/formatacao";

function Tag({ ferramenta }: { readonly ferramenta: string }) {
  return <p className="tag-ferramenta">{ferramenta}</p>;
}

function Introducao() {
  const tempoDeExperiencia = calcularTempoDeExperiencia(
    experienciasProfissionais
  );

  return (
    <div className="introducao background">
      <div className="introducao-conteudo">
        <div className="container-foto">
          <img src={Foto} alt={`Foto de ${sobre.nome}`} />
        </div>
        <div className="texto-introducao">
          <h2>{sobre.cargo}</h2>
          <p className="descricao-introducao">
            Cerca de <strong>{tempoDeExperiencia}</strong> de
            experiência profissional em desenvolvimento de software e mais de{" "}
            <strong>{sobre.anosEletronica} anos</strong> de experiência em
            assistência técnica em eletrônica. Experiência no desenvolvimento de
            aplicações web, sistemas de gerenciamento, integração com bancos de
            dados e trabalho em equipes utilizando metodologias ágeis. Busco{" "}
            <strong>novas oportunidades</strong> para ampliar minha experiência
            e contribuir com o desenvolvimento de soluções tecnológicas.
          </p>
          <div className="ferramentas">
            {sobre.tecnologiasPrincipais.map((tecnologia) => (
              <Tag key={tecnologia} ferramenta={tecnologia} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Introducao;

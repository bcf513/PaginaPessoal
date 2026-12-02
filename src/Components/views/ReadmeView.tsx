import {
  Briefcase,
  Code2,
  FolderOpen,
  GraduationCap,
  Info,
  Languages,
  Mail,
  MapPin,
  TerminalSquare,
  User,
} from "lucide-react";
import Foto from "../../assets/images/Minha_Foto.png";
import experienciasProfissionais from "../../db/ExperienciaProfissional";
import projetos from "../../db/Projeto";
import Sobre from "../../types/Sobre";
import { calcularTempoDeExperiencia } from "../../utils/formatacao";
import "./Views.css";

interface ReadmeViewProps {
  readonly sobre: Sobre;
  readonly onAbrirArquivo: (caminho: string) => void;
  readonly onAlternarTerminal: () => void;
}

interface AtalhoNavegacao {
  readonly titulo: string;
  readonly descricao: string;
  readonly caminho: string;
  readonly icone: JSX.Element;
}

export function ReadmeView({
  sobre,
  onAbrirArquivo,
  onAlternarTerminal,
}: ReadmeViewProps) {
  const tempoExperiencia = calcularTempoDeExperiencia(
    experienciasProfissionais
  );

  const atalhos: AtalhoNavegacao[] = [
    {
      titulo: "Sobre mim",
      descricao: "Trajetória e objetivos de carreira",
      caminho: "about.md",
      icone: <User size={16} aria-hidden="true" />,
    },
    {
      titulo: "Experiência profissional",
      descricao: "Iceberg Security, M1 Motors, ALEP e eletrônica",
      caminho: "experience/iceberg-security.json",
      icone: <Briefcase size={16} aria-hidden="true" />,
    },
    {
      titulo: "Projetos",
      descricao: `${projetos.length} projetos em destaque, incluindo Gralharia`,
      caminho: "projects/gralharia.json",
      icone: <Code2 size={16} aria-hidden="true" />,
    },
    {
      titulo: "Formação",
      descricao: "Engenharia de Software, ADS e Técnico em Eletroeletrônica",
      caminho: "education/academic.json",
      icone: <GraduationCap size={16} aria-hidden="true" />,
    },
    {
      titulo: "Cursos",
      descricao: "Formações complementares (Origamid e Danki Code)",
      caminho: "education/courses.json",
      icone: <FolderOpen size={16} aria-hidden="true" />,
    },
    {
      titulo: "Idiomas",
      descricao: "Português (Fluente) e Inglês (Avançado)",
      caminho: "education/languages.json",
      icone: <Languages size={16} aria-hidden="true" />,
    },
    {
      titulo: "Contato",
      descricao: "LinkedIn, WhatsApp, e-mail e GitHub",
      caminho: "contact.json",
      icone: <Mail size={16} aria-hidden="true" />,
    },
  ];

  return (
    <article className="view-markdown view-readme">
      <section className="readme-hero">
        <div className="readme-avatar-wrap">
          <img
            src={Foto}
            alt={`Foto de ${sobre.nome}`}
            className="readme-avatar"
          />
        </div>

        <div className="readme-hero-info">
          <p className="readme-eyebrow">README.md</p>
          <h1 className="readme-title">{sobre.nome}</h1>
          <p className="readme-role">{sobre.cargo}</p>
          <p className="readme-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{sobre.localizacao}</span>
          </p>

          <p className="readme-summary">
            Cerca de <strong>{tempoExperiencia}</strong> de experiência
            profissional em desenvolvimento de software e mais de{" "}
            <strong>{sobre.anosEletronica} anos</strong> de experiência em
            assistência técnica em eletrônica. {sobre.trajetoria[0]}{" "}
            {sobre.objetivo}
          </p>

          <div className="readme-tags" aria-label="Tecnologias principais">
            {sobre.tecnologiasPrincipais.map((tecnologia) => (
              <span key={tecnologia} className="view-tag">
                {tecnologia}
              </span>
            ))}
          </div>
        </div>
      </section>

      <aside className="readme-callout" aria-label="Aviso de navegação">
        <div className="readme-callout-header">
          <Info size={18} aria-hidden="true" />
          <strong>Você não é desenvolvedor? Permaneça por aqui!</strong>
        </div>
        <p>
          Esta página apresenta meu perfil profissional, minhas experiências e
          meus projetos de maneira simplificada.
        </p>
        <p>
          Não é necessário conhecer programação para navegar pelo portfólio. Se
          você está aqui para conhecer meu trabalho ou avaliar meu perfil
          profissional, encontrará as principais informações nesta página.
        </p>
        <p className="readme-callout-muted">
          Desenvolvedores curiosos podem explorar os arquivos e o terminal.
        </p>
      </aside>

      <section className="readme-section" aria-labelledby="readme-nav-title">
        <div className="readme-section-header">
          <h2 id="readme-nav-title">Navegação rápida</h2>
          <p>
            Clique em qualquer seção abaixo para abrir o arquivo correspondente
            no editor, sem sair desta página:
          </p>
        </div>

        <div className="readme-nav-grid">
          {atalhos.map((atalho) => (
            <button
              key={atalho.caminho}
              type="button"
              className="readme-nav-card"
              onClick={() => onAbrirArquivo(atalho.caminho)}
            >
              <div className="readme-nav-card-top">
                <span className="readme-nav-icon">{atalho.icone}</span>
                <span className="readme-nav-title">{atalho.titulo}</span>
              </div>
              <span className="readme-nav-desc">{atalho.descricao}</span>
              <span className="readme-nav-path">{atalho.caminho}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="readme-section" aria-labelledby="readme-guide-title">
        <h2 id="readme-guide-title">Como explorar este ambiente</h2>
        <ul className="readme-guide-list">
          <li>
            Use o <strong>Explorer</strong> na barra lateral esquerda para
            navegar pelas pastas de experiências, projetos, formação e
            habilidades.
          </li>
          <li>
            Alternando entre <strong>Preview</strong> e <strong>JSON</strong> no
            topo do editor, você escolhe entre visualização formatada ou dados
            estruturados.
          </li>
          <li>
            Use a barra de pesquisa no topo ou o ícone de lupa para localizar
            qualquer tecnologia ou projeto.
          </li>
        </ul>

        <button
          type="button"
          className="readme-terminal-cta"
          onClick={onAlternarTerminal}
        >
          <TerminalSquare size={16} aria-hidden="true" />
          <span>Abrir / alternar terminal interativo</span>
        </button>
      </section>
    </article>
  );
}

export default ReadmeView;

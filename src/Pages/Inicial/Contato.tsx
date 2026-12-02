import { ReactComponent as WhatsappIcon } from "../../assets/svg/icons/whatsapp.svg";
import { ReactComponent as LinkedinIcon } from "../../assets/svg/icons/linkedin.svg";
import { ReactComponent as GithubIcon } from "../../assets/svg/icons/github.svg";
import { ReactComponent as EmailIcon } from "../../assets/svg/icons/email.svg";
import { ReactComponent as PhoneIcon } from "../../assets/svg/icons/telefone.svg";
import { ReactComponent as HomeIcon } from "../../assets/svg/icons/home.svg";
import { FC, SVGProps } from "react";
import contatos from "../../db/Contato";
import { TipoContato } from "../../types/Contato";

const ICONES_CONTATO: Record<TipoContato, FC<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
  email: EmailIcon,
  github: GithubIcon,
  localizacao: HomeIcon,
};

function IconeComTexto({
  Icone,
  texto,
  href,
}: {
  Icone: FC<SVGProps<SVGSVGElement>>;
  texto: string;
  href?: string;
}) {
  const isExterno = href?.startsWith("http");
  return (
    <div className="icone-e-texto">
      <Icone />
      <a
        className={href ? "link-contato" : ""}
        href={href}
        target={isExterno ? "_blank" : undefined}
        rel={isExterno ? "noopener noreferrer" : undefined}
      >
        {texto}
      </a>
    </div>
  );
}

function Contato() {
  return (
    <div id="contato" className="secao contato background">
      <div className="subsecao">
        <div className="icone-e-texto">
          <PhoneIcon />
          <h2>Contato</h2>
        </div>
        <div className="lista-contato">
          {contatos.map((contato) => (
            <IconeComTexto
              key={contato.tipo}
              Icone={ICONES_CONTATO[contato.tipo]}
              texto={contato.valor}
              href={contato.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Contato;

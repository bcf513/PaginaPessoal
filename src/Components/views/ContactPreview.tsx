import { FC, SVGProps } from "react";
import { ExternalLink, Mail } from "lucide-react";
import { ReactComponent as EmailIcon } from "../../assets/svg/icons/email.svg";
import { ReactComponent as GithubIcon } from "../../assets/svg/icons/github.svg";
import { ReactComponent as HomeIcon } from "../../assets/svg/icons/home.svg";
import { ReactComponent as LinkedinIcon } from "../../assets/svg/icons/linkedin.svg";
import { ReactComponent as WhatsappIcon } from "../../assets/svg/icons/whatsapp.svg";
import Contato, { TipoContato } from "../../types/Contato";

const ICONES_CONTATO: Record<TipoContato, FC<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
  email: EmailIcon,
  github: GithubIcon,
  localizacao: HomeIcon,
};

interface ContactPreviewProps {
  readonly contatos: Contato[];
  readonly caminho: string;
}

export function ContactPreview({ contatos, caminho }: ContactPreviewProps) {
  return (
    <article className="view-markdown">
      <header className="view-doc-header">
        <span className="view-doc-path">{caminho}</span>
        <h1 className="view-heading-with-icon">
          <Mail size={22} aria-hidden="true" />
          <span>Contato</span>
        </h1>
        <p className="view-doc-subtitle">
          Canais oficiais para contato profissional e redes.
        </p>
      </header>

      <div className="view-stack">
        {contatos.map((contato) => {
          const Icone = ICONES_CONTATO[contato.tipo];
          const externo = contato.href?.startsWith("http");
          return (
            <div key={contato.tipo} className="view-contact-row">
              <span className="view-contact-svg">
                <Icone aria-hidden="true" />
              </span>
              <div className="view-contact-info">
                <span className="view-contact-label">{contato.rotulo}</span>
                {contato.href ? (
                  <a
                    href={contato.href}
                    target={externo ? "_blank" : undefined}
                    rel={externo ? "noopener noreferrer" : undefined}
                    className="view-external-link"
                  >
                    <span>{contato.valor}</span>
                    {externo && <ExternalLink size={14} aria-hidden="true" />}
                  </a>
                ) : (
                  <span className="view-contact-value">{contato.valor}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default ContactPreview;

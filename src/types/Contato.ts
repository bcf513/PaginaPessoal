export type TipoContato =
  | "linkedin"
  | "whatsapp"
  | "email"
  | "github"
  | "localizacao";

export default interface Contato {
  tipo: TipoContato;
  rotulo: string;
  valor: string;
  href?: string;
}

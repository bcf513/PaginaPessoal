import Curso from "./Curso";
import ExperienciaProfissional from "./ExperienciaProfissional";
import Idioma from "./Idioma";
import Projeto from "./Projeto";
import CategoriaHabilidade from "./Skill";
import Contato from "./Contato";
import Sobre from "./Sobre";

export type ExtensaoArquivo = "md" | "json";

export type TipoVisualizacao =
  | "readme"
  | "about"
  | "experience"
  | "project"
  | "academic"
  | "courses"
  | "languages"
  | "skills"
  | "contact"
  | "package";

export type DadosArquivo =
  | { kind: "readme"; data: Sobre }
  | { kind: "about"; data: Sobre }
  | { kind: "experience"; data: ExperienciaProfissional }
  | { kind: "project"; data: Projeto; destaque?: boolean }
  | { kind: "academic"; data: Curso[] }
  | { kind: "courses"; data: Curso[] }
  | { kind: "languages"; data: Idioma[] }
  | { kind: "skills"; data: CategoriaHabilidade }
  | { kind: "contact"; data: Contato[] }
  | { kind: "package"; data: Record<string, unknown> };

export interface ArquivoVirtual {
  id: string;
  nome: string;
  caminho: string;
  extensao: ExtensaoArquivo;
  tipo: "arquivo";
  visualizacao: TipoVisualizacao;
  linguagem: "Markdown" | "JSON";
  dados: DadosArquivo;
  conteudoBruto: string;
}

export interface DiretorioVirtual {
  id: string;
  nome: string;
  caminho: string;
  tipo: "diretorio";
  filhos: NoSistemaArquivos[];
}

export type NoSistemaArquivos = ArquivoVirtual | DiretorioVirtual;

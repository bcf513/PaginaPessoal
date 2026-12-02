import cursos from "./Curso";
import experienciasProfissionais from "./ExperienciaProfissional";
import idiomas from "./Idioma";
import projetos from "./Projeto";
import habilidades from "./Skill";
import contatos from "./Contato";
import sobre from "./Sobre";
import {
  ArquivoVirtual,
  DiretorioVirtual,
  NoSistemaArquivos,
} from "../types/FileSystem";
import ExperienciaProfissional from "../types/ExperienciaProfissional";
import {
  calcularTempoDeExperiencia,
  formatarDataISO,
} from "../utils/formatacao";

function criarSlug(texto: string): string {
  return texto
    .split(" - ")[0]
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function serializarExperiencia(exp: ExperienciaProfissional) {
  return {
    empresa: exp.empresa,
    funcao: exp.funcao,
    periodo: {
      inicio: formatarDataISO(exp.dataInicio),
      fim: exp.dataFim ? formatarDataISO(exp.dataFim) : null,
    },
    desenvolvedor: exp.desenvolvedor,
    ...(exp.tecnologias ? { tecnologias: exp.tecnologias } : {}),
    responsabilidades: exp.descricao
      .split("\n")
      .map((linha) => linha.trim())
      .filter(Boolean)
      .map((linha) => linha.replace(/^-\s*/, "")),
  };
}

function gerarReadmeMarkdown(): string {
  const tempoDev = calcularTempoDeExperiencia(experienciasProfissionais);
  return [
    `# ${sobre.nome}`,
    `**${sobre.cargo}** — ${sobre.localizacao}`,
    "",
    `Cerca de ${tempoDev} de experiência profissional em desenvolvimento de software e mais de ${sobre.anosEletronica} anos de experiência em assistência técnica em eletrônica.`,
    "",
    `## Tecnologias principais`,
    sobre.tecnologiasPrincipais.map((t) => `- ${t}`).join("\n"),
    "",
    `## Objetivo`,
    sobre.objetivo,
  ].join("\n");
}

function gerarAboutMarkdown(): string {
  const tempoDev = calcularTempoDeExperiencia(experienciasProfissionais);
  return [
    `# Sobre mim`,
    "",
    `**${sobre.nome}** — ${sobre.cargo} (${sobre.localizacao})`,
    "",
    `Com cerca de ${tempoDev} de atuação profissional em desenvolvimento de software e mais de ${sobre.anosEletronica} anos em assistência técnica em eletrônica:`,
    "",
    ...sobre.trajetoria.map((item) => `- ${item}`),
    "",
    `## Objetivo`,
    sobre.objetivo,
  ].join("\n");
}

const packageMetadata = {
  name: "paginapessoal",
  private: true,
  type: "module",
  description: "Portfólio pessoal — Bruno Colaço Ferreira",
  stack: {
    framework: "React 18",
    language: "TypeScript 5",
    bundler: "Vite 4",
    plugins: ["vite-plugin-svgr"],
  },
};

const arquivosExperiencia: ArquivoVirtual[] = experienciasProfissionais.map(
  (exp) => {
    const slug = criarSlug(exp.empresa);
    const nome = `${slug}.json`;
    const caminho = `experience/${nome}`;
    return {
      id: caminho,
      nome,
      caminho,
      extensao: "json",
      tipo: "arquivo",
      visualizacao: "experience",
      linguagem: "JSON",
      dados: { kind: "experience", data: exp },
      conteudoBruto: JSON.stringify(serializarExperiencia(exp), null, 2),
    };
  }
);

const arquivosProjetos: ArquivoVirtual[] = projetos.map((proj, index) => {
  const slug = criarSlug(proj.projeto);
  const nome = `${slug}.json`;
  const caminho = `projects/${nome}`;
  return {
    id: caminho,
    nome,
    caminho,
    extensao: "json",
    tipo: "arquivo",
    visualizacao: "project",
    linguagem: "JSON",
    dados: { kind: "project", data: proj, destaque: index === 0 },
    conteudoBruto: JSON.stringify(proj, null, 2),
  };
});

const cursosAcademicos = cursos.filter((c) => c.formacao);
const cursosComplementares = cursos.filter((c) => !c.formacao);

const arquivosEducacao: ArquivoVirtual[] = [
  {
    id: "education/academic.json",
    nome: "academic.json",
    caminho: "education/academic.json",
    extensao: "json",
    tipo: "arquivo",
    visualizacao: "academic",
    linguagem: "JSON",
    dados: { kind: "academic", data: cursosAcademicos },
    conteudoBruto: JSON.stringify(cursosAcademicos, null, 2),
  },
  {
    id: "education/courses.json",
    nome: "courses.json",
    caminho: "education/courses.json",
    extensao: "json",
    tipo: "arquivo",
    visualizacao: "courses",
    linguagem: "JSON",
    dados: { kind: "courses", data: cursosComplementares },
    conteudoBruto: JSON.stringify(cursosComplementares, null, 2),
  },
  {
    id: "education/languages.json",
    nome: "languages.json",
    caminho: "education/languages.json",
    extensao: "json",
    tipo: "arquivo",
    visualizacao: "languages",
    linguagem: "JSON",
    dados: { kind: "languages", data: idiomas },
    conteudoBruto: JSON.stringify(idiomas, null, 2),
  },
];

const arquivosSkills: ArquivoVirtual[] = habilidades.map((cat) => {
  const nome = `${cat.id}.json`;
  const caminho = `skills/${nome}`;
  return {
    id: caminho,
    nome,
    caminho,
    extensao: "json",
    tipo: "arquivo",
    visualizacao: "skills",
    linguagem: "JSON",
    dados: { kind: "skills", data: cat },
    conteudoBruto: JSON.stringify(cat, null, 2),
  };
});

export const arquivoReadme: ArquivoVirtual = {
  id: "README.md",
  nome: "README.md",
  caminho: "README.md",
  extensao: "md",
  tipo: "arquivo",
  visualizacao: "readme",
  linguagem: "Markdown",
  dados: { kind: "readme", data: sobre },
  conteudoBruto: gerarReadmeMarkdown(),
};

export const arquivoAbout: ArquivoVirtual = {
  id: "about.md",
  nome: "about.md",
  caminho: "about.md",
  extensao: "md",
  tipo: "arquivo",
  visualizacao: "about",
  linguagem: "Markdown",
  dados: { kind: "about", data: sobre },
  conteudoBruto: gerarAboutMarkdown(),
};

export const arvoreArquivos: DiretorioVirtual = {
  id: "root",
  nome: "bruno-portfolio",
  caminho: "",
  tipo: "diretorio",
  filhos: [
    arquivoReadme,
    arquivoAbout,
    {
      id: "experience",
      nome: "experience",
      caminho: "experience",
      tipo: "diretorio",
      filhos: arquivosExperiencia,
    },
    {
      id: "projects",
      nome: "projects",
      caminho: "projects",
      tipo: "diretorio",
      filhos: arquivosProjetos,
    },
    {
      id: "education",
      nome: "education",
      caminho: "education",
      tipo: "diretorio",
      filhos: arquivosEducacao,
    },
    {
      id: "skills",
      nome: "skills",
      caminho: "skills",
      tipo: "diretorio",
      filhos: arquivosSkills,
    },
    {
      id: "contact.json",
      nome: "contact.json",
      caminho: "contact.json",
      extensao: "json",
      tipo: "arquivo",
      visualizacao: "contact",
      linguagem: "JSON",
      dados: { kind: "contact", data: contatos },
      conteudoBruto: JSON.stringify(contatos, null, 2),
    },
    {
      id: "package.json",
      nome: "package.json",
      caminho: "package.json",
      extensao: "json",
      tipo: "arquivo",
      visualizacao: "package",
      linguagem: "JSON",
      dados: { kind: "package", data: packageMetadata },
      conteudoBruto: JSON.stringify(packageMetadata, null, 2),
    },
  ],
};

function coletarArquivos(no: NoSistemaArquivos): ArquivoVirtual[] {
  if (no.tipo === "arquivo") {
    return [no];
  }
  return no.filhos.flatMap(coletarArquivos);
}

export const todosArquivos: ArquivoVirtual[] = coletarArquivos(arvoreArquivos);

export function buscarArquivoPorCaminho(
  caminho: string
): ArquivoVirtual | undefined {
  const normalizado = caminho.replace(/^\/+/, "");
  return todosArquivos.find((arquivo) => arquivo.caminho === normalizado);
}

export function buscarDiretorioPorCaminho(
  caminho: string,
  atual: DiretorioVirtual = arvoreArquivos
): DiretorioVirtual | undefined {
  const normalizado = caminho.replace(/^\/+|\/+$/g, "");
  if (atual.caminho === normalizado) {
    return atual;
  }
  for (const filho of atual.filhos) {
    if (filho.tipo === "diretorio") {
      const encontrado = buscarDiretorioPorCaminho(normalizado, filho);
      if (encontrado) return encontrado;
    }
  }
  return undefined;
}

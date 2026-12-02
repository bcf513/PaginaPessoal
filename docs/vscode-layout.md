# Developer Portfolio IDE

## Documentação de design e implementação

**Projeto:** Portfólio pessoal — Bruno Colaço Ferreira (`PaginaPessoal`)  
**Conceito:** Interface inspirada no Visual Studio Code  
**Objetivo:** Apresentação profissional para oportunidades de Desenvolvedor Full Stack  
**Referência visual:** VS Code Dark, alinhado à paleta escura já utilizada no projeto (`--c12: #181818` e `--c2: #e0e0e0`)  
**Plataforma:** Web responsiva (SPA)  
**Stack atual do projeto:** React 18, TypeScript, Vite e `vite-plugin-svgr` (CSS padrão / arquivos `.modules.css`)

---

# 1. Visão geral

O projeto consiste em um portfólio pessoal que simula um ambiente de desenvolvimento inspirado no Visual Studio Code.

A interface deverá apresentar o currículo e os projetos profissionais como se fossem arquivos de um repositório aberto em um editor de código.

O visitante poderá navegar por diretórios, abrir arquivos, alternar entre abas, visualizar documentos formatados e utilizar um terminal com comandos simulados.

A experiência deverá combinar três objetivos:

- Apresentar informações profissionais de maneira clara e acessível.
- Demonstrar familiaridade com ferramentas e conceitos do desenvolvimento de software.
- Criar uma experiência interativa e diferenciada, sem prejudicar a usabilidade.

## 1.1. Conceito central

O portfólio será apresentado como um repositório pessoal:

`bruno-portfolio/`

Cada diretório representa uma categoria profissional, enquanto os arquivos representam informações específicas sobre a trajetória do desenvolvedor.

O conteúdo deverá ser armazenado de maneira estruturada e separado da camada visual.

## 1.2. Público-alvo

- Recrutadores e profissionais de RH.
- Empresas em busca de desenvolvedores Full Stack.
- Desenvolvedores interessados em conhecer os projetos e a implementação.
- Visitantes interessados na trajetória profissional.

A interface deverá atender também a visitantes sem conhecimentos de programação.

---

# 2. Direção visual

## 2.1. Referência estética

Utilizar o Visual Studio Code como referência de composição e interação, evitando uma reprodução literal da interface original.

Elementos visuais:

- Tema escuro.
- Fundo grafite.
- Painéis com diferentes níveis de contraste.
- Bordas discretas.
- Tipografia monoespaçada para elementos técnicos.
- Ícones associados a arquivos, diretórios e ferramentas.
- Destaques coloridos inspirados em syntax highlighting.
- Animações discretas.

## 2.2. Paleta de cores

O projeto atual já define em `src/App.css` os tokens `--c12: #181818` (fundo escuro) e `--c2: #e0e0e0` (texto claro). A paleta da interface IDE deve partir dessa base existente:

| Elemento            | Cor sugerida | Observação no projeto atual |
| ------------------- | ------------ | --------------------------- |
| Fundo principal     | #1E1E1E      | Área do editor              |
| Barra superior      | #181818      | Já definido como `--c12`    |
| Sidebar             | #252526      | Explorer e painéis laterais |
| Editor              | #1E1E1E      |                             |
| Painéis secundários | #252526      |                             |
| Bordas              | #3C3C3C      |                             |
| Texto principal     | #E0E0E0      | Já definido como `--c2`     |
| Texto secundário    | #858585      |                             |
| Azul de destaque    | #3794FF      |                             |
| Amarelo             | #E9B949      |                             |
| Verde               | #6A9955      |                             |
| Roxo                | #C586C0      |                             |
| Barra de status     | #007ACC      |                             |

As cores poderão ser ajustadas durante a implementação, preservando o contraste e a identidade visual.

## 2.3. Tipografia

- Interface e títulos: `"Helvetica", Arial, sans-serif` (atual em `src/App.css`) ou `Inter` / `Space Grotesk` (caso adicionadas).
- Editor e Terminal: fonte monoespaçada (`JetBrains Mono`, `Fira Code` ou `monospace` com fallback do sistema).

---

# 3. Estrutura geral da interface

A interface deverá ser composta pelos seguintes elementos:

- Title Bar: barra superior com identificação do portfólio.
- Activity Bar: barra lateral de ferramentas.
- Explorer: navegação pelo sistema de arquivos.
- Editor: área principal de visualização.
- Tabs: abas dos arquivos abertos.
- Terminal: painel inferior com comandos simulados.
- Status Bar: barra inferior com informações do ambiente.

## 3.1. Organização visual

### Title Bar

Responsável por apresentar:

- Identificação `bruno-portfolio`.
- Campo de pesquisa de arquivos.
- Controles visuais da interface.
- Acesso a configurações de apresentação, se implementadas.

### Activity Bar

Deverá conter ícones para:

- Explorer.
- Search.
- Source Control (opcional, inicialmente decorativo).
- Extensions (opcional, inicialmente decorativo).
- Perfil ou informações pessoais.

A ferramenta Explorer será selecionada por padrão.

Não implementar controles decorativos que aparentem possuir funcionalidades inexistentes.

### Explorer

Deverá apresentar a árvore de diretórios e arquivos.

Funcionalidades:

- Expandir e recolher diretórios.
- Abrir arquivos.
- Destacar o arquivo selecionado.
- Exibir ícones conforme a extensão.
- Preservar a estrutura de diretórios.
- Permitir navegação por teclado.

### Editor

Responsável por apresentar o conteúdo dos arquivos selecionados.

Deverá oferecer:

- Abas para arquivos abertos.
- Alternância entre arquivos.
- Fechamento de abas.
- Destaque da aba ativa.
- Breadcrumbs.
- Numeração de linhas para arquivos de código e dados.
- Syntax highlighting.
- Visualização formatada para determinados arquivos.

### Terminal

Painel inferior com comandos simulados.

Deverá permitir:

- Digitação de comandos.
- Execução de comandos autorizados.
- Exibição do resultado.
- Histórico de comandos.
- Limpeza do terminal.
- Sugestões de comandos disponíveis.

### Status Bar

Apresentar informações como:

- Branch fictícia: `main`.
- Status do ambiente.
- Linguagem do arquivo selecionado.
- Encoding.
- Tipo de arquivo.
- Informações de linha e coluna, quando aplicável.

Não apresentar indicadores falsos de compilação, erros ou Git real.

---

# 4. Tela inicial — README.md

A primeira tela apresentada ao visitante deverá ser um README simulado.

O objetivo é introduzir o desenvolvedor e explicar como navegar pelo portfólio.

## 4.1. Conteúdo

O README deverá aproveitar e unificar as informações atualmente presentes em `src/Pages/Introducao/Introducao.tsx` e `src/Pages/Inicial/Contato.tsx`:

- Nome completo (`Bruno Colaço Ferreira`).
- Identificação profissional (`Desenvolvedor Full Stack`).
- Localização (`Curitiba, Paraná, Brasil`).
- Apresentação pessoal (incluindo o cálculo dinâmico de tempo de experiência em desenvolvimento já existente em `Introducao.tsx` via `calcularTempoDeExperiencia()`, além dos mais de 4 anos em assistência técnica em eletrônica).
- Fotografia (`src/assets/images/Minha_Foto.png`).
- Tecnologias principais atualmente listadas (`Typescript`, `Next.js`, `React`, `Python`, `Git`).
- Alerta para visitantes não desenvolvedores.
- Orientações de navegação.
- Acesso ao ambiente completo.

## 4.2. Alerta para visitantes

O README deverá apresentar um alerta visual destacado, com a mensagem:

> **Você não é desenvolvedor? Permaneça por aqui!**
>
> Esta página apresenta meu perfil profissional, minhas experiências e meus projetos de maneira simplificada.
>
> Não é necessário conhecer programação para navegar pelo portfólio. Se você está aqui para conhecer meu trabalho ou avaliar meu perfil profissional, encontrará as principais informações nesta página.
>
> Desenvolvedores curiosos podem explorar os arquivos e o terminal.

O alerta deverá ser informativo, sem bloquear a navegação ou impedir o acesso ao restante do portfólio.

## 4.3. Navegação simplificada

O README deverá disponibilizar links para:

- Sobre mim.
- Experiência profissional.
- Projetos.
- Formação.
- Cursos.
- Idiomas.
- Contato.

Esses links deverão abrir os respectivos arquivos no editor, sem recarregar a página.

## 4.4. Transição para o ambiente completo

O README e a IDE deverão compartilhar o mesmo ambiente.

Não deverá ocorrer uma navegação para outra página ou recarregamento do site.

O visitante poderá abrir arquivos diretamente pelo Explorer ou pelos links do README.

---

# 5. Estrutura de diretórios e arquivos (Explorer simulado)

O Explorer da IDE deverá representar os dados reais já existentes em `src/db/` e nas seções de `src/Pages/Inicial/`:

```text
bruno-portfolio/
├── README.md
├── about.md
├── experience/
│   ├── iceberg-security.json
│   ├── m1-motors.json
│   ├── assembleia-legislativa-pr.json
│   ├── mastercorp.json
│   └── cel-expresso.json
├── projects/
│   ├── gralharia.json
│   ├── renault-transformation-day.json
│   └── comparador-de-tabelas.json
├── education/
│   ├── academic.json
│   ├── courses.json
│   └── languages.json
├── skills/
│   ├── frontend.json
│   ├── backend.json
│   ├── databases.json
│   └── tools.json
├── contact.json
└── package.json
```

Os diretórios representam categorias de informações profissionais.

Os arquivos virtuais do Explorer deverão ser alimentados diretamente a partir dos dados reais e verificáveis em `src/db/`, evitando duplicação manual.

Não adicionar experiências, competências ou níveis técnicos sem confirmação.

## 5.1. README.md

Documento inicial de apresentação.

Formato: Markdown.

Conteúdo:

- Identificação profissional (`Bruno Colaço Ferreira — Desenvolvedor Full Stack`).
- Resumo pessoal (com tempo de experiência calculado dinamicamente a partir de `src/db/ExperienciaProfissional.ts`).
- Fotografia (`src/assets/images/Minha_Foto.png`).
- Tecnologias principais (`Typescript`, `Next.js`, `React`, `Python`, `Git`).
- Alerta de navegação.
- Links para os demais arquivos.

## 5.2. about.md

Apresentação pessoal mais detalhada, consolidando o texto atualmente em `src/Pages/Introducao/Introducao.tsx`.

Deverá apresentar:

- Trajetória profissional.
- Experiência com desenvolvimento de software (Web, sistemas de gerenciamento, integração com bancos de dados e metodologias ágeis).
- Experiência anterior em assistência técnica em eletrônica (mais de 4 anos).
- Objetivos de carreira (busca por novas oportunidades para ampliar experiência e contribuir com soluções tecnológicas).

## 5.3. experience/

Cada experiência de `src/db/ExperienciaProfissional.ts` deverá corresponder a um arquivo JSON independente:

- `iceberg-security.json` — **Iceberg Security** (`Desenvolvedor Backend`, dez/2024 – out/2025, `Django (Python)`, `PostgreSQL`).
- `m1-motors.json` — **M1 Motors** (`Desenvolvedor Backend`, set/2024 – nov/2024, `Django (Python)`, `Sqlite`).
- `assembleia-legislativa-pr.json` — **Assembleia Legislativa do Paraná - Assessor Parlamentar de Deputado Estadual** (`Desenvolvedor Full Stack`, fev/2024 – set/2024, `Flask (Python)`, `HTML`, `CSS`, `Javascript`, `MongoDB`).
- `mastercorp.json` — **Mastercorp do Brasil** (`Assistente Técnico em Eletrônica`, jul/2022 – fev/2024).
- `cel-expresso.json` — **Cel Expresso Equipamentos de Comunicação** (`Assistente Técnico em Eletrônica`, jul/2017 – mar/2020).

Cada arquivo deverá apresentar:

- Empresa (`empresa`).
- Cargo (`funcao`).
- Período (`dataInicio` e `dataFim`, formatados como na lógica atual de `ExperienciaProfissional.tsx`).
- Tecnologias utilizadas (`tecnologias`, quando aplicável).
- Descrição / responsabilidades (`descricao`, compatível com listas e sub-listas já tratadas por `src/Components/Descricao/Descricao.tsx`).
- Flag indicativa da área de desenvolvimento (`desenvolvedor`), usada no cálculo de tempo de experiência.

## 5.4. projects/

Cada projeto ativo em `src/db/Projeto.ts` deverá possuir um arquivo JSON independente:

- `gralharia.json` — **Gralharia - Cofundador e Desenvolvedor** (`Setembro de 2026`, `Next.js`, `https://gralharia.com.br/`).
- `renault-transformation-day.json` — **Renault Transformation Day - Desafio Supply Chain** (`Setembro de 2023` – `Novembro de 2023`, `Unity3D`, `C#`, notícia Uninter).
- `comparador-de-tabelas.json` — **Comparador de Tabelas Simples** (`Python`, `Tkinter`, repositório GitHub).

*(Observação: o item `CodeLeap - Teste de Front-End` encontra-se comentado em `src/db/Projeto.ts` e não deve ser exibido enquanto permanecer inativo.)*

Cada projeto deverá apresentar:

- Nome (`projeto`).
- Período (`dataInicio` / `dataFim`, quando disponíveis).
- Habilidades / tecnologias (`habilidades`).
- Descrição estruturada (`descricao`).
- Link externo funcional (`link`).

O projeto **Gralharia** deverá receber tratamento visual diferenciado, por ser o projeto de destaque atual.

## 5.5. education/

Arquivos baseados em `src/db/Curso.ts` e na seção de idiomas de `src/Pages/Inicial/Formacao.tsx`:

- `academic.json` — Formação acadêmica (`formacao: true` em `Curso.ts`):
  - Uninter — Engenharia de Software (`Prev. 2027`)
  - Uninter — Análise e Desenvolvimento de Sistemas (`2024`)
  - Senai — Técnico em Eletroeletrônica (`2016`)
- `courses.json` — Cursos complementares (`formacao: false` em `Curso.ts`):
  - Origamid (`UI Design para Iniciantes - 34h`, `Typescript para Iniciantes - 22h`, `React com Typescript - 10h`)
  - Danki Code (`Desenvolvimento de Jogos - 87h`)
- `languages.json` — Idiomas (atualmente fixos em `Formacao.tsx`, a extrair para `src/db/`):
  - Português (`Fluente`)
  - Inglês (`Avançado`)

## 5.6. skills/

Arquivos derivados exclusivamente das tecnologias realmente presentes no portfólio (`Introducao.tsx`, `ExperienciaProfissional.ts` e `Projeto.ts`):

- `frontend.json` — `Typescript`, `React`, `Next.js`, `HTML`, `CSS`, `Javascript`.
- `backend.json` — `Python`, `Django (Python)`, `Flask (Python)`, `Jinja2`, `C#`.
- `databases.json` — `PostgreSQL`, `MongoDB`, `Sqlite`.
- `tools.json` — `Git`, `Unity3D`, `Tkinter`, `Linux (Kubuntu)`, `Kanban`.

Não utilizar porcentagens arbitrárias de domínio ou níveis de conhecimento sem uma avaliação fundamentada.

## 5.7. contact.json

Deverá centralizar os dados atualmente em `src/Pages/Inicial/Contato.tsx`:

- E-mail: `bcf513@gmail.com` (adicionar link funcional `mailto:bcf513@gmail.com`, atualmente sem `href` no componente).
- LinkedIn: `https://www.linkedin.com/in/bcf513/`
- GitHub: `https://github.com/bcf513`
- WhatsApp: `https://wa.me/5541998083550` (`+55 41 99808-3550`)
- Localização: `Curitiba, Paraná, Brasil`

Os contatos clicáveis deverão possuir links funcionais com abertura segura quando externos (`target="_blank" rel="noopener noreferrer"`).

## 5.8. package.json

Arquivo ilustrativo baseado no `package.json` real do repositório (`paginapessoal`):

- Nome do projeto (`paginapessoal`).
- Framework e bundler reais (`react`, `react-dom`, `vite`, `vite-plugin-svgr`).
- Linguagem (`typescript`).

Não deverá representar dependências ou frameworks inexistentes na implementação (como Next.js, caso não haja migração).

---

# 6. Organização do projeto e dos dados

Os dados profissionais deverão permanecer separados dos componentes visuais, evoluindo a estrutura já existente em `src/`.

## 6.1. Estrutura atual do repositório

```text
src/
├── main.tsx
├── App.tsx
├── App.css
├── index.css
├── assets/
│   ├── images/          # Minha_Foto.png e backgrounds das seções
│   └── svg/icons/       # Ícones SVG importados via vite-plugin-svgr
├── Components/
│   ├── Descricao/
│   │   └── Descricao.tsx
│   └── Header/
│       ├── Header.tsx
│       ├── Header.modules.css
│       └── Menu.tsx
├── Pages/
│   ├── Inicial/
│   │   ├── Inicial.tsx
│   │   ├── ExperienciaProfissional.tsx
│   │   ├── Formacao.tsx
│   │   ├── Projetos.tsx
│   │   └── Contato.tsx
│   └── Introducao/
│       ├── Introducao.tsx
│       └── Introducao.modules.css
├── db/
│   ├── Curso.ts
│   ├── ExperienciaProfissional.ts
│   └── Projeto.ts
└── types/
    ├── Curso.ts
    ├── ExperienciaProfissional.ts
    └── Projeto.ts
```

### Pontos de atenção na estrutura atual

- **Dados já centralizados:** `ExperienciaProfissional.ts`, `Projeto.ts` e `Curso.ts` já vivem em `src/db/` com suas interfaces em `src/types/`.
- **Dados ainda acoplados aos componentes:** Idiomas (`Formacao.tsx`), contatos (`Contato.tsx`), resumo pessoal e lista de tecnologias principais (`Introducao.tsx`) estão hardcoded no JSX e deverão ser migrados para `src/db/`.
- **Estilos:** Os arquivos `Header.modules.css` e `Introducao.modules.css` usam o sufixo `.modules.css` (plural) e são importados globalmente (`import "./...modules.css"`), junto com `src/App.css`. Caso se adote CSS Modules escopados no Vite, o padrão correto é `.module.css` (singular).
- **Reutilização:** O componente `src/Components/Descricao/Descricao.tsx` já interpreta texto corrido, bullet points (`- `) e sub-itens (`  - `), podendo ser reutilizado nos visualizadores Preview.

## 6.2. Estrutura alvo sugerida (sobre a base atual)

Em vez de criar pastas paralelas como `src/app/` ou `src/data/` (que pertenciam ao exemplo em Next.js), recomenda-se expandir a organização atual:

```text
src/
├── App.tsx
├── App.css
├── assets/              # Mantido (fotos e SVGs existentes)
├── db/                  # Fonte única de verdade dos dados
│   ├── Curso.ts
│   ├── ExperienciaProfissional.ts
│   ├── Projeto.ts
│   ├── Idioma.ts        # Novo (extraído de Formacao.tsx)
│   ├── Contato.ts       # Novo (extraído de Contato.tsx)
│   ├── Skill.ts         # Novo (derivado/consolidado)
│   ├── Sobre.ts         # Novo (extraído de Introducao.tsx)
│   └── FileSystem.ts    # Novo (árvore de arquivos virtuais ligada ao db/)
├── types/               # Interfaces correspondentes
├── features/            # Lógica de estado da IDE, abas e interpretador do terminal
├── Components/
│   ├── Descricao/       # Mantido
│   ├── ide/             # TitleBar, ActivityBar, Explorer, Editor, Tabs, Terminal, StatusBar
│   └── views/           # ReadmeView, MarkdownView, JsonView, PreviewView
└── utils/               # Formatadores (ex.: cálculo de tempo de experiência, datas)
```

Não duplicar informações entre `src/db/` e os arquivos exibidos na IDE: o conteúdo JSON exibido no editor pode ser gerado dinamicamente a partir dos objetos já definidos em `src/db/` (via serialização).

## 6.3. Tipagem

Manter e expandir as interfaces já existentes em `src/types/`:

- `ExperienciaProfissional` (`src/types/ExperienciaProfissional.ts`): `dataInicio: Date`, `dataFim?: Date`, `funcao: string`, `empresa: string`, `descricao: string`, `desenvolvedor: boolean`, `tecnologias?: string[]`.
- `Projeto` (`src/types/Projeto.ts`): `dataInicio?: string`, `dataFim?: string`, `projeto: string`, `habilidades: string[]`, `descricao: string`, `link: string`.
- `Curso` (`src/types/Curso.ts`): `data?: string`, `instituicao: string`, `cursos: string[]`, `formacao: boolean`.

Novos modelos a criar em `src/types/`:

- `Idioma`
- `Contato`
- `CategoriaHabilidade`
- `Sobre`
- `ArquivoVirtual` e `DiretorioVirtual` (para tipar a árvore do Explorer).

Validar e formatar os dados (como conversão de `Date` em `ExperienciaProfissional.ts` e quebra de linhas em `descricao`) antes de apresentá-los no JSON Viewer e no Preview.

---

# 7. Visualização dos arquivos

Cada extensão deverá possuir um comportamento específico.

## 7.1. Markdown

Arquivos `.md` deverão ser renderizados como documentos formatados.

Recursos:

- Títulos.
- Parágrafos.
- Listas.
- Links.
- Imagens.
- Blocos de código.
- Alertas e destaques.

## 7.2. JSON

Arquivos `.json` deverão possuir dois modos de visualização:

**JSON**

- Conteúdo estruturado.
- Numeração de linhas.
- Syntax highlighting.
- Recuo e formatação.
- Identificação visual de propriedades, valores e arrays.

**Preview**

- Apresentação visual dos dados.
- Informações organizadas em seções.
- Tecnologias em etiquetas.
- Links funcionais.
- Imagens, quando disponíveis.

A alternância deverá ocorrer dentro do editor, mantendo o arquivo aberto.

## 7.3. TypeScript

Arquivos `.ts` poderão apresentar informações técnicas e demonstrações de código.

Utilizar syntax highlighting.

Não é necessário executar o código exibido.

## 7.4. Arquivos não suportados

Apresentar uma visualização de fallback com:

- Nome do arquivo.
- Extensão.
- Mensagem informativa.
- Possibilidade de retornar ao README.

---

# 8. Sistema de arquivos simulado

O Explorer deverá utilizar uma estrutura de dados centralizada.

Cada arquivo deverá possuir:

- Identificador único.
- Nome.
- Caminho.
- Extensão.
- Tipo.
- Conteúdo ou referência aos dados.
- Configuração de visualização.

Cada diretório deverá possuir:

- Identificador.
- Nome.
- Caminho.
- Lista de arquivos e diretórios filhos.

A navegação deverá utilizar essa estrutura como fonte de verdade.

Evitar criar condicionais individuais para cada arquivo dentro do componente Explorer.

A identificação do componente de visualização deverá ocorrer a partir do tipo de arquivo e de sua configuração.

---

# 9. Gerenciamento de abas

O editor deverá permitir múltiplos arquivos abertos simultaneamente.

Funcionalidades:

- Abrir arquivo.
- Alternar entre abas.
- Fechar aba.
- Identificar aba ativa.
- Evitar abas duplicadas para o mesmo arquivo.
- Manter o estado de visualização de cada arquivo quando apropriado.

Ao abrir um arquivo pelo Explorer, sua aba deverá ser selecionada automaticamente.

Ao fechar a aba ativa, selecionar outra aba disponível.

O README deverá ser a primeira aba aberta.

---

# 10. Terminal interativo

O terminal deverá simular um ambiente de linha de comando.

Não será necessário implementar um shell real.

## 10.1. Comandos disponíveis

| Comando                        | Função                               |
| ------------------------------ | ------------------------------------ |
| `help`                         | Exibe comandos disponíveis           |
| `clear`                        | Limpa o terminal                     |
| `whoami`                       | Apresenta o perfil profissional      |
| `ls`                           | Lista arquivos e diretórios          |
| `pwd`                          | Apresenta o diretório atual simulado |
| `cd projects`                  | Navega para um diretório             |
| `cat about.md`                 | Exibe o conteúdo de um arquivo       |
| `open projects/gralharia.json` | Abre um arquivo no editor            |
| `projects`                     | Lista projetos                       |
| `experience`                   | Lista experiências                   |
| `education`                    | Lista formações e cursos             |
| `contact`                      | Apresenta informações de contato     |

## 10.2. Comportamento

- Receber texto digitado pelo visitante.
- Interpretar apenas comandos autorizados.
- Apresentar respostas no painel.
- Permitir histórico de comandos.
- Permitir navegação pelo histórico utilizando as setas.
- Apresentar sugestões de comandos.
- Exibir mensagens para comandos desconhecidos.

## 10.3. Segurança

Não utilizar `eval`, `Function` ou execução de comandos do sistema operacional.

O terminal deverá funcionar exclusivamente por meio de um interpretador de comandos previamente definido.

Os comandos deverão acessar apenas os dados públicos do portfólio.

---

# 11. Interações e navegação

A interface deverá funcionar sem recarregamento de página.

Interações principais:

- Selecionar diretórios.
- Expandir e recolher pastas.
- Abrir arquivos.
- Fechar abas.
- Alternar entre Preview e JSON.
- Executar comandos no terminal.
- Navegar por links internos.
- Abrir links externos.
- Redimensionar ou recolher o painel do terminal.
- Retornar ao README.

O estado global da interface deverá controlar:

- Arquivos abertos.
- Arquivo selecionado.
- Aba ativa.
- Diretórios expandidos.
- Visibilidade do terminal.
- Conteúdo do terminal.
- Diretório atual simulado.

Utilizar uma solução de gerenciamento de estado compatível com a complexidade do projeto, evitando abstrações desnecessárias.

---

# 12. Responsividade

A experiência deverá ser adaptada para desktop, tablet e dispositivos móveis.

## 12.1. Desktop

Priorizar a experiência completa.

- Activity Bar visível.
- Explorer lateral.
- Editor central.
- Terminal inferior.
- Status Bar.

## 12.2. Tablet

- Explorer recolhível.
- Editor ocupando o espaço principal.
- Terminal recolhível.
- Controles adaptados à largura disponível.

## 12.3. Mobile

A interface deverá preservar a identidade de IDE sem tentar reproduzir rigidamente a disposição desktop.

Recomendações:

- Explorer acessível por painel ou drawer.
- Editor em largura total.
- Abas com rolagem horizontal.
- Terminal recolhível.
- Controles com áreas de toque adequadas.
- Conteúdo JSON com rolagem horizontal controlada.
- Preview priorizado para facilitar a leitura.

O README deverá continuar sendo a experiência inicial.

---

# 13. Acessibilidade e usabilidade

Requisitos:

- Navegação por teclado.
- Foco visual perceptível.
- Contraste adequado.
- Textos alternativos para imagens.
- Botões com nomes acessíveis.
- Elementos interativos identificáveis.
- Não depender exclusivamente de cores para comunicar estados.
- Respeitar a preferência por redução de movimento.
- Garantir que informações importantes não dependam do terminal.

A interface deverá permanecer compreensível mesmo para visitantes que nunca utilizaram o VS Code.

---

# 14. Desempenho e implementação

Considerações técnicas para o projeto atual em **React + Vite + TypeScript**:

- Utilizar componentes React reutilizáveis (aproveitando componentes já existentes como `src/Components/Descricao/Descricao.tsx`).
- Evitar carregar bibliotecas pesadas sem necessidade.
- Carregar imagens de maneira otimizada (atentando para o peso de ativos em `src/assets/images/`, como `Minha_Foto.png`).
- Utilizar carregamento sob demanda (`React.lazy` e `Suspense` com code-splitting do Vite) para recursos opcionais ou syntax highlighters pesados.
- Evitar renderizações desnecessárias ao digitar no terminal.
- Preservar a navegação interna sem recarregamentos (SPA client-side).
- Manter os dados profissionais centralizados em `src/db/` e tipados em `src/types/`.

Para syntax highlighting, avaliar uma biblioteca leve compatível com Vite/SPA, como Prism, Highlight.js ou Shiki (carregada sob demanda).

Para ícones:
- Reaproveitar os SVGs já existentes em `src/assets/svg/icons/` via `vite-plugin-svgr` para ícones de contato e seções.
- Utilizar uma biblioteca consistente, como `lucide-react`, para os ícones de interface da IDE (arquivos, pastas, abas, terminal e controles).

Não é necessário incorporar um editor de código real completo (como Monaco Editor). Uma implementação própria de visualização é suficiente e mais leve para o escopo do portfólio.

---

# 15. Etapas de implementação

## Fase 1 — Fundação e consolidação dos dados

- Reaproveitar `src/db/` e `src/types/` existentes (`Curso`, `ExperienciaProfissional`, `Projeto`).
- Extrair para `src/db/` os dados ainda acoplados aos componentes (idiomas de `Formacao.tsx`, contatos de `Contato.tsx`, resumo e tecnologias de `Introducao.tsx`).
- Criar os novos modelos em `src/types/` (`Idioma`, `Contato`, `Sobre`, `CategoriaHabilidade`, sistema de arquivos virtual).
- Criar `src/db/FileSystem.ts` mapeando a árvore virtual diretamente para os dados de `src/db/`.
- Definir os tokens visuais da IDE em CSS a partir de `--c12` e `--c2` em `src/App.css`.

## Fase 2 — Interface principal

- Implementar Title Bar.
- Implementar Activity Bar.
- Implementar Explorer.
- Implementar Editor.
- Implementar Tabs.
- Implementar Status Bar.

## Fase 3 — README

- Desenvolver a tela inicial.
- Apresentar a fotografia e o perfil.
- Implementar o alerta para não desenvolvedores.
- Implementar links de navegação.

## Fase 4 — Visualizadores

- Implementar Markdown Preview.
- Implementar JSON Viewer.
- Implementar JSON Preview.
- Implementar visualização de projetos.
- Implementar visualização de experiências.
- Implementar demais visualizadores.

## Fase 5 — Terminal

- Implementar interface do terminal.
- Criar interpretador de comandos.
- Implementar comandos autorizados.
- Implementar histórico.
- Integrar os comandos com o sistema de arquivos.

## Fase 6 — Refinamento

- Implementar responsividade.
- Ajustar animações.
- Revisar acessibilidade.
- Otimizar desempenho.
- Testar navegação.
- Revisar os dados apresentados.

---

# 16. Critérios de aceitação

A implementação será considerada funcional quando:

- O site abrir diretamente no README.
- O alerta para não desenvolvedores estiver visível.
- O visitante conseguir navegar pelo Explorer.
- Diretórios puderem ser expandidos e recolhidos.
- Arquivos puderem ser abertos no editor.
- Múltiplas abas funcionarem corretamente.
- Arquivos JSON possuírem visualização de código e Preview.
- Projetos apresentarem informações e links funcionais.
- O terminal interpretar os comandos previstos.
- Comandos inválidos apresentarem mensagens apropriadas.
- O terminal não executar código arbitrário.
- O conteúdo permanecer acessível em dispositivos móveis.
- Os dados profissionais estiverem separados dos componentes.
- Nenhuma informação profissional fictícia for apresentada como verdadeira.

---

# 17. Diretrizes de manutenção

A inclusão de uma nova experiência, projeto ou curso deverá exigir preferencialmente apenas:

- Adicionar o registro no arquivo correspondente em `src/db/` (ex.: `ExperienciaProfissional.ts`, `Projeto.ts`, `Curso.ts`).
- Garantir que o sistema de arquivos virtual (`src/db/FileSystem.ts`) mapeie automaticamente ou registre a nova entrada.
- Utilizar um visualizador já existente.

Evitar criar componentes específicos para cada nova experiência ou projeto quando um visualizador genérico puder atender à necessidade.

A arquitetura deverá permitir ampliar o portfólio sem reconstruir a interface.

---

# 18. Resultado esperado

O resultado será um portfólio que combina:

- Currículo profissional.
- Apresentação de projetos.
- Repositório pessoal simulado.
- Interface inspirada em uma IDE.
- Terminal interativo.
- Navegação por arquivos.
- Visualização de dados estruturados.

O visitante deverá conseguir consultar o perfil profissional de maneira convencional ou explorar o ambiente como se estivesse navegando por um projeto de software.

**Princípio fundamental:** a estética de IDE deve enriquecer a apresentação profissional, nunca dificultar o acesso às informações.

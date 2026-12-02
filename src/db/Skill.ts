import CategoriaHabilidade from "../types/Skill";

const habilidades: CategoriaHabilidade[] = [
  {
    id: "frontend",
    categoria: "Frontend",
    tecnologias: ["Typescript", "React", "Next.js", "HTML", "CSS", "Javascript"],
  },
  {
    id: "backend",
    categoria: "Backend",
    tecnologias: ["Python", "Django (Python)", "Flask (Python)", "Jinja2", "C#"],
  },
  {
    id: "databases",
    categoria: "Bancos de Dados",
    tecnologias: ["PostgreSQL", "MongoDB", "Sqlite"],
  },
  {
    id: "tools",
    categoria: "Ferramentas e Metodologias",
    tecnologias: ["Git", "Unity3D", "Tkinter", "Linux (Kubuntu)", "Kanban"],
  },
];

export default habilidades;

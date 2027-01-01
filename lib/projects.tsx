export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  demo?: string;
  repo?: string;
  year: number;
};

export const projects: Project[] = [
  {
    slug: "projet-1",
    title: "Nom du projet 1",
    description: "Une phrase qui explique ce que ça fait et pourquoi c'est utile.",
    stack: ["Next.js", "TypeScript", "Postgres"],
    demo: "https://example.com",
    repo: "https://github.com/cianney/projet-1",
    year: 2025,
  },
  {
    slug: "projet-2",
    title: "Nom du projet 2",
    description: "Une phrase qui explique ce que ça fait et pourquoi c'est utile.",
    stack: ["Node", "Fastify", "Docker"],
    repo: "https://github.com/cianney/projet-2",
    year: 2024,
  },
  {
    slug: "projet-3",
    title: "Nom du projet 3",
    description: "Une phrase qui explique ce que ça fait et pourquoi c'est utile.",
    stack: ["React", "Tailwind"],
    demo: "https://example.com",
    repo: "https://github.com/cianney/projet-3",
    year: 2024,
  },
];
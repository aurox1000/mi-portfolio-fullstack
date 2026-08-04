import { useState } from "react";
import { projects } from "../data/Project";
import ProjectCard from "../components/ProjectCard";

// Cada filtro sabe qué tecnologías le corresponden.
// "todos" con array vacío = no filtra nada.
const filters = [
  { label: "todos", tech: [] as string[] },
  { label: "C# / Blazor", tech: ["C#", "Blazor"] },
  { label: "Laravel", tech: ["Laravel"] },
  { label: "React", tech: ["React"] },
  { label: "Django", tech: ["Django"] },
  { label: "Flutter", tech: ["Flutter"] },
  { label: "Go", tech: ["Go"] },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("todos");
  const active = filters.find((f) => f.label === activeFilter);

  // Estado derivado: se recalcula en cada render, no se guarda en useState
  const visibleProjects =
    active && active.tech.length > 0
      ? projects.filter((p) => p.tech.some((t) => active.tech.includes(t)))
      : projects;

  return (
    <section className="px-7 pt-8 pb-10">
      <p className="font-mono text-[13px] tracking-[1px] text-accent mb-2">
        &gt; mis proyectos
      </p>

      <h1 className="text-[32px] font-medium text-fg tracking-[-0.5px] mb-1.5">
        Portafolio de trabajo<span className="text-accent">.</span>
      </h1>

      <p className="text-sm text-muted mb-5.5">
        {visibleProjects.length} proyectos full stack cubriendo backend,
        frontend y móvil.
      </p>

      <div className="flex gap-2 flex-wrap mb-6">
        {filters.map((filter) => (
          <button
            key={filter.label}
            onClick={() => setActiveFilter(filter.label)}
            className={`font-mono text-xs rounded-md px-3.25 py-1.5 transition-colors ${
              activeFilter === filter.label
                ? "text-white bg-accent"
                : "text-fg-soft bg-surface border border-border hover:bg-surface-hover"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} variant="banner" />
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <p className="text-sm text-muted">
          No hay proyectos con eso filtro todavia.
        </p>
      )}
    </section>
  );
}

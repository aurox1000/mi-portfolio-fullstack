import { useState } from "react";
import { projects } from "../data/Project";
import RoadmapRow from "../features/roadmap/RoadmapRow";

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

  const total = visibleProjects.length;
  const etiquetaProyecto = total === 1 ? "proyecto" : "proyectos";

  return (
    <section className="pt-8 pb-10">
      <p className="font-mono text-label tracking-[1px] text-accent mb-2">
        &gt; mis proyectos
      </p>

      <h1 className="text-title font-medium text-fg mb-1.5">
        Portafolio de trabajo<span className="text-accent">.</span>
      </h1>

      <p className="text-small text-muted mb-5.5">
        {projects.length} proyectos full stack cubriendo backend, frontend y
        móvil.
      </p>

      <div
        role="group"
        aria-label="Filtrar por tecnología"
        className="flex gap-2 flex-wrap mb-6"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.label;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() => setActiveFilter(filter.label)}
              aria-pressed={isActive}
              className={`font-mono text-xs rounded-md px-3.25 py-1.5 transition-colors ${
                isActive
                  ? "text-on-accent bg-accent"
                  : "text-fg-soft bg-surface border border-border hover:bg-surface-hover"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {/*Contador: solo si hay un filtro elegido y ese filtro tiene resultados */}
        {activeFilter !== "todos" && total > 0 && (
          <p className="text-small text-muted mb-4">
            {total} {etiquetaProyecto} con {activeFilter}
          </p>
        )}
      </div>

      <ol role="list" className="border-b border-border">
        {visibleProjects.map((project) => (
          <RoadmapRow
            key={project.id}
            project={project}
            number={projects.indexOf(project) + 1}
          />
        ))}
      </ol>
      {/* Zona viva: siempre existe, el mensaje aparece adentro */}
      <div aria-live="polite">
        {total === 0 && (
          <p className="text-small text-muted">
            No hay proyectos con ese filtro todavía.
          </p>
        )}
      </div>
    </section>
  );
}

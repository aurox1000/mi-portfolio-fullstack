import { useState } from "react";
import { projects } from "../data/Project";
import RoadmapRow from "../features/roadmap/RoadmapRow";
import TypedText from "../components/TypedText";

/** Filtros de la página. Un filtro con `tech` vacío muestra todos los proyectos. */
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

  const visibleProjects =
    active && active.tech.length > 0
      ? projects.filter((p) => p.tech.some((t) => active.tech.includes(t)))
      : projects;

  const total = visibleProjects.length;
  const etiquetaProyecto = total === 1 ? "proyecto" : "proyectos";

  return (
    <section className="pt-14 pb-10">
      <p aria-hidden="true" className="font-mono text-label text-fg-soft mb-3">
        <span className="text-accent">&gt;</span> proyectos
      </p>

      <h1 className="font-mono font-stretch-110% text-3xl sm:text-title font-medium text-fg">
        <TypedText text="Lo que estoy construyendo" />
      </h1>

      <p className="text-body text-muted mt-3 mb-8 max-w-prose">
        {projects.length} proyectos full stack, en el orden en que los
        construyo. Los que ya hice en empresa los reconstruyo desde cero para
        poder mostrar el código.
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
              className={`rounded-md border px-2.5 py-1 font-mono text-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? "border-accent bg-accent-bg text-accent-pale"
                  : "border-border text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {activeFilter !== "todos" && total > 0 && (
          <p className="font-mono text-label text-muted mb-2">
            {total} {etiquetaProyecto} con {activeFilter}
          </p>
        )}
      </div>

      {total > 0 && (
        <ol role="list" className="border-b border-border">
          {visibleProjects.map((project) => (
            <RoadmapRow
              key={project.id}
              project={project}
              number={projects.indexOf(project) + 1}
            />
          ))}
        </ol>
      )}

      {/* La región se monta vacía para que el lector de pantalla anuncie el mensaje al aparecer. */}
      <div aria-live="polite">
        {total === 0 && (
          <p className="border-t border-border pt-6 text-body text-muted">
            Todavía no hay proyectos con {activeFilter}.
          </p>
        )}
      </div>
    </section>
  );
}

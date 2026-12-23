import type { Project, ProjectStatus } from "../../data/Project";

/** Presentación de cada estado. El verde (text-code) se reserva para proyectos en línea. */
const STATUS: Record<
  ProjectStatus,
  { symbol: string; label: string; className: string }
> = {
  completado: { symbol: "●", label: "en línea", className: "text-code" },
  "en-progreso": {
    symbol: "◐",
    label: "en desarrollo",
    className: "text-accent-light",
  },
  planeado: { symbol: "○", label: "planeado", className: "text-muted" },
};
interface RoadmapRowProps {
  project: Project;
  number: number;
}

export default function RoadmapRow({ project, number }: RoadmapRowProps) {
  const status = STATUS[project.status];
  const position = String(number).padStart(2, "0");

  return (
    <li className="flex gap-4 border-t border-border py-6 sm:gap-6">
      <span
        aria-hidden="true"
        className="w-8 shrink-0 pt-1.5 font-mono text-label text-muted"
      >
        {position}
      </span>

      <div className="flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-lead font-medium text-fg">{project.title}</h2>
          <p className={`font-mono text-label ${status.className}`}>
            <span aria-hidden="true">{status.symbol}</span> {status.label}
          </p>
        </div>

        <p className="mt-1.5 max-w-prose text-small text-muted">
          {project.description}
        </p>

        {project.builtAtWork && (
          <p className="mt-2 font-mono text-label text-fg-soft">
            ya lo hice en empresa
          </p>
        )}

        <ul
          role="list"
          aria-label="Tecnologías"
          className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-soft"
        >
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-3 flex gap-5 font-mono text-label">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-accent-light underline underline-offset-4 hover:text-accent-pale"
              >
                repositorio<span className="sr-only"> de {project.title}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-accent-light underline underline-offset-4 hover:text-accent-pale"
              >
                demo<span className="sr-only"> de {project.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

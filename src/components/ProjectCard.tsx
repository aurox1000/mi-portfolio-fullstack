import type { Project } from "../data/Project";
import { IconBrandGithub, IconExternalLink } from "@tabler/icons-react";

type CardVariant = "compact" | "banner";

// El contrato de ENTRADA: qué hay que pasarle al componente.
// Convención: <NombreComponente>Props
interface ProjectCardProps {
  project: Project;
  variant?: CardVariant;
}

// { project } es desestructuración: extrae esa propiedad del objeto de props.
export default function ProjectCard({
  project,
  variant = "compact",
}: ProjectCardProps) {
  const Icon = project.icon;
  const isBanner = variant === "banner";

  return (
    <div
      className={`bg-surface border border-border rounded-xl backdrop-blur-[10px] ${
        isBanner ? "overflow-hidden" : "p-4"
      }`}
    >
      {isBanner ? (
        /* Banda con degradado */
        <div className="h-[70px] bg-linear-to-br from-accent-bg to-code-bg flex items-center justify-center text-accent-pale">
          <Icon size={24} />
        </div>
      ) : (
        /* Cabecera compacta: lo que ya tienes en las líneas 27-56 */
        <div className="flex justify-between items-start">
          <span className="size-8.5 rounded-lg bg-accent-bg inline-flex items-center justify-center text-accent-light">
            <Icon size={18} />
          </span>
          <div className="flex gap-2 text-faint">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Repositorio de ${project.title}`}
                className="hover:text-accent-light transition-colors"
              >
                <IconBrandGithub size={15} />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Demo de ${project.title}`}
                className="hover:text-accent-light transition-colors"
              >
                <IconExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      )}
      <div className={isBanner ? "p-3.5" : ""}>
        <p
          className={`text-[15px] font-medium text-fg mb-1 ${isBanner ? "" : "mt-3"}`}
        >
          {project.title}
        </p>
        <p className="text-[12.5px] text-muted leading-normal line-clamp-2">
          {project.description}
        </p>
        <div className="flex gap-1.5 flex-wrap mt-3">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`font-mono text-[10.5px] rounded px-1.75 py-0.75 ${
                isBanner
                  ? "text-accent-light bg-accent-bg"
                  : "text-code-pale bg-code-bg"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

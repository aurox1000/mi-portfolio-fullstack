import type { Project } from "../data/Project";
import { IconBrandGithub, IconExternalLink } from "@tabler/icons-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between">
        <span className="inline-flex size-8.5 items-center justify-center rounded-lg bg-accent-bg text-accent-light">
          <Icon size={18} aria-hidden="true" />
        </span>

        <div className="-mr-1.5 -mt-1.5 flex text-muted">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Repositorio de ${project.title}`}
              className="group inline-flex size-7 items-center justify-center rounded-md hover:text-accent-light focus-visible:text-accent-light transition-colors"
            >
              <IconBrandGithub
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demo de ${project.title}`}
              className="group inline-flex size-7 items-center justify-center rounded-md hover:text-accent-light focus-visible:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors"
            >
              <IconExternalLink
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          )}
        </div>
      </div>

      <h3 className="mt-3 mb-1 text-small font-medium text-fg">
        {project.title}
      </h3>
      <p className="line-clamp-2 text-label text-muted">
        {project.description}
      </p>

      <ul
        role="list"
        aria-label="Tecnologías"
        className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-soft"
      >
        {project.tech.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

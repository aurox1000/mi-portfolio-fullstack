import TerminalPrompt from "../features/terminal/TerminalPrompt";
import { Link } from "react-router-dom";
import { skills } from "../data/skills";
import { projects } from "../data/Project";
import ProjectCard from "../components/ProjectCard";
import { useTypewriter } from "../hooks/useTypewriter";

export default function Home() {
  const { typed, done } = useTypewriter("whoami");

  return (
    <section className="pt-14 pb-10">
      <p aria-hidden="true" className="font-mono text-label text-fg-soft mb-3">
        <span className="text-accent">&gt;</span> {typed}
        {!done && <span className="animate-pulse">▌</span>}
      </p>
      <h1
        className={`font-mono font-stretch-110% text-display font-medium text-fg transition-all duration-500 motion-reduce:transition-none ${
          done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        Vicente Cortes
      </h1>

      <p className="text-lead text-fg-soft mt-3">
        Desarrollador Full Stack Jr con 3 años de experiencia
      </p>

      <p className="text-body text-muted mt-4 max-w-prose">
        Construyo aplicaciones de principio a fin, del backend a la interfaz,
        con C#, Blazor, Laravel, React y Django.
      </p>
      <div className="mt-8 max-w-prose">
        <TerminalPrompt />
      </div>

      <div className="flex gap-3 mt-7">
        <Link
          to="/projects"
          className="inline-block bg-accent text-on-accent rounded-lg px-5.5 py-2.75 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Ver Proyectos
        </Link>
        {/* TODO: descomentar cuando exista src/assets/cv.pdf
            Requiere tambien: import cvUrl from "../assets/cv.pdf";
        <a
          href={cvUrl}
          download="CV-Vicente-Cortes.pdf"
          className="inline-block bg-surface border border-dim text-fg rounded-lg px-5.5 py-2.75 text-sm font-medium hover:bg-surface-hover transition-colors"
        >
          Descargar CV
        </a>
        */}
      </div>
      <div className="pb-4 mt-10">
        <h2 className="font-mono text-label text-fg-soft mb-3.5">
          Stack principal
        </h2>

        <div className="flex flex-wrap gap-2">
          {skills
            .filter((skill) => skill.featured)
            .map((skill) => (
              <span
                key={skill.name}
                className="font-mono text-xs text-accent-pale bg-accent-bg border border-accent-border rounded-md px-2.75 py-1.25"
              >
                {skill.name}
              </span>
            ))}
        </div>
      </div>
      <div className="pb-10 mt-8">
        <h2 className="font-mono text-label text-fg-soft mb-3.5">
          Proyectos destacados
        </h2>

        <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </div>
    </section>
  );
}

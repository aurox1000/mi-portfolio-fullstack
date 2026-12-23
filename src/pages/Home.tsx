import { Link } from "react-router-dom";
import { skills } from "../data/skills";
import { projects } from "../data/Project";
import ProjectCard from "../components/ProjectCard";
import { useTypewriter } from "../hooks/useTypewriter";

export default function Home() {
  const { typed, done } = useTypewriter("hola, soy");

  return (
    <section className="pt-14 pb-10">
      <p className="font-mono text-label tracking-[1px] text-accent mb-3">
        {/* Para lectores de pantalla: la frase completa, invisible en pantalla */}
        <span className="sr-only">hola, soy</span>
        {/* Lo visual: letra por letra + cursor. aria-hidden = el lector lo ignora */}
        <span aria-hidden="true">
          &gt; {typed}
          {!done && <span className="animate-pulse">▌</span>}
        </span>
      </p>
      <h1
        className={`text-display font-medium text-fg transition-all duration-500 motion-reduce:transition-none ${
          done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        Vicente Cortes<span className="text-accent">.</span>
      </h1>

      <p className="text-lead text-fg-soft mt-3">
        Full Stack Developer Jr · 3 años de experiencia
      </p>

      <p className="text-body text-muted mt-4 max-w-prose">
        C# · Blazor · Laravel · React · Django. Construyo aplicaciones de
        principio a fin, del backend a la interfaz.
      </p>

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
        <p className="font-mono text-label text-code mb-3.5">
          // stack principal
        </p>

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
        <p className="font-mono text-label text-code mb-3.5">
          // proyectos destacados
        </p>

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

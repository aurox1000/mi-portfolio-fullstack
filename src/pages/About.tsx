import { experience, yearsOfExperience } from "../data/experience";
import TypedText from "../components/TypedText";
import { skills, type SkillLevel } from "../data/skills";

/** Orden y etiqueta de cada nivel en la columna de stack. */
const LEVELS: { level: SkillLevel; label: string }[] = [
  { level: "domino", label: "Domino" },
  { level: "aprendiendo", label: "Aprendiendo" },
  { level: "basico", label: "Básico" },
];

const monthFormat = new Intl.DateTimeFormat("es-MX", {
  month: "short",
  year: "numeric",
});

/** Convierte una fecha "AAAA-MM" en texto corto, por ejemplo "sep 2023". */
function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return monthFormat.format(new Date(year, month - 1));
}

export default function About() {
  return (
    <section className="pt-14 pb-10">
      <p aria-hidden="true" className="font-mono text-label text-fg-soft mb-3">
        <span className="text-accent">&gt;</span> sobre-mi
      </p>

      <h1 className="font-mono font-stretch-110% text-3xl sm:text-title font-medium text-fg">
        <TypedText text="Vicente Cortes Hernández" />
      </h1>

      <div className="mt-8 grid gap-12 md:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <div className="max-w-prose space-y-4 text-body text-fg-soft">
            <p>
              Soy ingeniero de software en Puebla, con {yearsOfExperience()}{" "}
              años desarrollando sistemas para empresa. Hoy trabajo en una
              plataforma multitenant de arrendamiento con .NET y React. Antes
              construí sistemas internos de inventario, asistencias y
              capacitación con Blazor, y módulos de facturación conectados al
              SAT.
            </p>
            <p>
              Antes de programar trabajé cinco años en ventas en Liverpool,
              usando SAP del lado del usuario. Por eso, al levantar
              requerimientos, pienso primero en quién va a usar el sistema.
              También tengo experiencia en soporte técnico, telefonía y redes.
              Inglés B1, disponible para trabajo remoto.
            </p>
          </div>

          <h2 className="mt-14 text-lead font-medium text-fg">Experiencia</h2>
          <ol role="list" className="mt-4 border-b border-border">
            {experience.map((job) => (
              <li
                key={`${job.company}-${job.start}`}
                className="border-t border-border py-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-body font-medium text-fg">
                    {job.company}
                  </h3>
                  <p className="font-mono text-label text-muted">
                    <time dateTime={job.start}>{formatMonth(job.start)}</time>
                    {" – "}
                    {job.end ? (
                      <time dateTime={job.end}>{formatMonth(job.end)}</time>
                    ) : (
                      "hoy"
                    )}
                  </p>
                </div>
                <p className="text-small text-fg-soft">
                  {job.role}
                  {job.client && `, asignado a ${job.client}`}
                </p>
                <p className="mt-2 text-small text-muted">{job.summary}</p>
                <ul
                  role="list"
                  aria-label="Tecnologías"
                  className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-soft"
                >
                  {job.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h2 className="mt-14 text-lead font-medium text-fg">Formación</h2>
          <div className="mt-4 border-y border-border py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-body font-medium text-fg">
                Ingeniería en Tecnologías de la Información y Comunicaciones
              </h3>
              <p className="font-mono text-label text-muted">
                <time dateTime="2022">2022</time>
              </p>
            </div>
            <p className="text-small text-fg-soft">
              Instituto Tecnológico de Puebla
            </p>
          </div>
        </div>

        <aside
          aria-labelledby="stack-title"
          className="md:sticky md:top-24 md:self-start"
        >
          <h2 id="stack-title" className="text-lead font-medium text-fg">
            Stack
          </h2>
          {LEVELS.map(({ level, label }) => (
            <div key={level} className="mt-6">
              <h3 className="font-mono text-label text-muted">{label}</h3>
              <ul
                role="list"
                className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-soft"
              >
                {skills
                  .filter((skill) => skill.level === level)
                  .map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

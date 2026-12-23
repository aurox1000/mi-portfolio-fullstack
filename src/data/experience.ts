export interface Experience {
  company: string;
  /** Empresa cliente donde se realizó la asignación, cuando aplica. */
  client?: string;
  role: string;
  /** Formato "AAAA-MM". */
  start: string;
  /** Formato "AAAA-MM". Sin valor = puesto actual. */
  end?: string;
  summary: string;
  tech: string[];
}

export const experience: Experience[] = [
  {
    company: "Framelova Partner",
    client: "Saturn5",
    role: "Ingeniero de software",
    start: "2026-05",
    summary:
      "Plataforma multitenant de arrendamiento de vehículos: facturación, transferencias SPEI, firma electrónica e integraciones de pagos, notificaciones y monitoreo.",
    tech: ["C#", ".NET 10", "React", "TypeScript", "SQL Server", "Metabase"],
  },
  {
    company: "Framelova Partner",
    client: "Autotek",
    role: "Ingeniero de software",
    start: "2023-09",
    end: "2026-05",
    summary:
      "Sistemas internos de inventario cíclico, matriz de habilidades y control de asistencias con relojes biométricos y conexión a SAP. Levantamiento de requerimientos y soporte de ambientes.",
    tech: ["C#", ".NET 8", "Blazor", "Radzen", "JavaScript", "GitLab"],
  },
  {
    company: "Transportes Marva",
    role: "Programador",
    start: "2023-03",
    end: "2023-08",
    summary: "Nuevos módulos del sistema interno de logística.",
    tech: ["C#", "Windows Forms", "LINQ", "Dapper", "SQL Server", "Azure"],
  },
  {
    company: "Criteria Inteligencia de Negocios",
    role: "Desarrollador web",
    start: "2022-10",
    end: "2023-03",
    summary:
      "Sitios web, automatización de procesos y módulos de facturación con validación fiscal ante el SAT.",
    tech: ["C#", "PHP", "Laravel", "Metronic"],
  },
];

export function yearsOfExperience(today = new Date()): number {
  const first = experience.map((e) => e.start).sort()[0];
  const [year, month] = first.split("-").map(Number);
  const months =
    (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month);
  return Math.floor(months / 12);
}

import { socials } from "../../data/socials";

export interface OutputLine {
  text: string;
  href?: string;
}

export type CommandResult =
  | { type: "output"; lines: OutputLine[] }
  | { type: "navigate"; to: string }
  | { type: "clear" }
  | { type: "toggle-flame" };

export interface Command {
  name: string;
  description: string;
  aliases?: string[];
  run: () => CommandResult;
}

export const commands: Command[] = [
  {
    name: "ayuda",
    description: "Lista los comandos disponibles",
    run: () => ({
      type: "output",
      lines: commands.map((c) => ({ text: `${c.name} — ${c.description}` })),
    }),
  },
  {
    name: "proyectos",
    description: "Abre la lista de proyectos",
    run: () => ({ type: "navigate", to: "/projects" }),
  },
  {
    name: "sobre-mi",
    description: "Abre mi perfil y stack",
    run: () => ({ type: "navigate", to: "/about" }),
  },
  {
    name: "contacto",
    description: "Muestra dónde encontrarme",
    run: () => ({
      type: "output",
      lines: socials.map((s) => ({ text: s.label, href: s.href })),
    }),
  },
  {
    name: "fuego",
    description: "Enciende o apaga la estela del cursor",
    run: () => ({ type: "toggle-flame" }),
  },
  {
    name: "limpiar",
    description: "Limpia la terminal",
    aliases: ["clear", "cls"],
    run: () => ({ type: "clear" }),
  },
];

export function runCommand(input: string): CommandResult {
  const name = input.trim().toLowerCase();
  if (name === "") return { type: "output", lines: [] };

  const command = commands.find(
    (c) => c.name === name || c.aliases?.includes(name),
  );

  if (!command) {
    return {
      type: "output",
      lines: [
        {
          text: `No existe el comando "${name}". Escribe "ayuda" para ver la lista.`,
        },
      ],
    };
  }

  return command.run();
}

import { useId, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { runCommand, type OutputLine } from "./commands";
import { useFlame } from "../cursor-flame/flameContext";

const SUGGESTIONS = ["ayuda", "proyectos", "contacto"];

interface Entry {
  id: string;
  input: string;
  lines: OutputLine[];
}

export default function TerminalPrompt() {
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<Entry[]>([]);
  const navigate = useNavigate();
  const inputId = useId();
  const { trailEnabled, toggleTrail } = useFlame();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setValue("");
    execute(value);
  }

  function execute(input: string) {
    if (input.trim() === "") return;

    const result = runCommand(input);

    if (result.type === "clear") {
      setHistory([]);
      return;
    }

    if (result.type === "navigate") {
      navigate(result.to);
      return;
    }

    if (result.type === "toggle-flame") {
      toggleTrail();
      addEntry(input, [
        {
          text: trailEnabled
            ? "Estela del cursor desactivada. El clic conserva su efecto."
            : "Estela del cursor activada.",
        },
      ]);
      return;
    }

    addEntry(input, result.lines);
  }

  function addEntry(input: string, lines: OutputLine[]) {
    setHistory((prev) => [...prev, { id: crypto.randomUUID(), input, lines }]);
  }

  return (
    <div className="font-mono text-label">
      <div aria-live="polite">
        {history.map((entry) => (
          <div key={entry.id} className="mb-3">
            <p className="text-fg-soft">
              <span aria-hidden="true" className="text-accent">
                &gt;
              </span>{" "}
              {entry.input}
            </p>
            {entry.lines.map((line) => (
              <p key={line.text} className="text-muted">
                {line.href ? (
                  <a
                    href={line.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-light underline underline-offset-4 hover:text-accent-pale"
                  >
                    {line.text}
                  </a>
                ) : (
                  line.text
                )}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-b border-border py-2 focus-within:border-accent focus-within:shadow-[0_1px_0_var(--color-accent)] transition-[border-color,box-shadow]"
      >
        <label htmlFor={inputId} className="sr-only">
          Escribe un comando
        </label>
        <span aria-hidden="true" className="text-accent">
          &gt;
        </span>
        <input
          id={inputId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder='escribe "ayuda"'
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-muted"
        />
      </form>

      <div
        role="group"
        aria-label="Comandos sugeridos"
        className="mt-3 flex flex-wrap gap-2"
      >
        {SUGGESTIONS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => execute(name)}
            className="rounded-md border border-border px-2.5 py-1 text-muted hover:border-accent hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

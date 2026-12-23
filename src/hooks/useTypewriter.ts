import { useEffect, useState } from "react";

interface TypewriterOptions {
  /** Milisegundos entre cada letra. */
  speed?: number;
  /** Milisegundos antes de la primera letra. */
  startDelay?: number;
  /** Mientras sea false, la escritura no arranca. */
  enabled?: boolean;
}

/** Revela `text` letra por letra. Con movimiento reducido muestra el texto completo desde el inicio. */
export function useTypewriter(
  text: string,
  { speed = 55, startDelay = 400, enabled = true }: TypewriterOptions = {},
) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const [count, setCount] = useState(reduceMotion ? text.length : 0);

  useEffect(() => {
    if (!enabled || count >= text.length) return;

    const delay = count === 0 ? startDelay : speed;
    const id = window.setTimeout(() => setCount((c) => c + 1), delay);
    return () => window.clearTimeout(id);
  }, [enabled, count, text.length, speed, startDelay]);

  return {
    typed: text.slice(0, count),
    done: count >= text.length,
  };
}

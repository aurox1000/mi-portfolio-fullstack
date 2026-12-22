import { useEffect, useState } from "react";

export function useTypewriter(text: string, speed = 55, starDelay = 400) {
  //reduce el movimiento del sistema
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion:reduce)",
  ).matches;

  // si se pidio, arranca con el texto completo
  const [count, setCount] = useState(reduceMotion ? text.length : 0);

  useEffect(() => {
    if (count >= text.length) return; // se termino;

    //La primera letra espera el starDelay, las demás esperan speed
    const delay = count === 0 ? starDelay : speed;
    const id = window.setTimeout(() => setCount((c) => c + 1), delay);

    //CLENAUP: si el componente se desmonta (cambia de pagina);
    //cancela el timer pendiente. sin esto -> fuga de memoria

    return () => window.clearTimeout(id);
  }, [count, text.length, speed, starDelay]);

  return {
    typed: text.slice(0, count), //lo que se ve hasta ahora
    done: count >= text.length, // true cuando termina.
  };
}

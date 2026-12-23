import { useTypewriter } from "../hooks/useTypewriter";

interface TypedTextProps {
  text: string;
  /** Mientras sea false, la escritura no arranca. */
  enabled?: boolean;
}

/**
 * Escribe el texto letra por letra. El texto completo reserva su espacio desde el inicio
 * para que el contenido inferior no se desplace, y los lectores de pantalla lo reciben completo.
 */
export default function TypedText({ text, enabled }: TypedTextProps) {
  const { typed, done } = useTypewriter(text, { enabled });

  return (
    <span className="grid">
      <span className="invisible col-start-1 row-start-1">{text}</span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {typed}
        {!done && <span className="inline-block w-0 animate-pulse">▌</span>}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

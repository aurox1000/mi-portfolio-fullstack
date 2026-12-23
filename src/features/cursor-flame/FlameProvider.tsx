import { useEffect, useState, type ReactNode } from "react";
import { FlameContext } from "./flameContext";

const STORAGE_KEY = "flame-trail";

/** Activa por defecto; solo se respeta "off" si el visitante la desactivó antes. */
function getInitialTrail(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export default function FlameProvider({ children }: { children: ReactNode }) {
  const [trailEnabled, setTrailEnabled] = useState(getInitialTrail);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, trailEnabled ? "on" : "off");
    } catch {
      // Sin persistencia, la preferencia se mantiene durante la visita.
    }
  }, [trailEnabled]);

  const toggleTrail = () => setTrailEnabled((on) => !on);

  return (
    <FlameContext value={{ trailEnabled, toggleTrail }}>{children}</FlameContext>
  );
}

import { createContext, useContext } from "react";

export interface FlameContextValue {
  trailEnabled: boolean;
  toggleTrail: () => void;
}

export const FlameContext = createContext<FlameContextValue | null>(null);

/** Estado de la estela del cursor. Debe usarse dentro de FlameProvider. */
export function useFlame(): FlameContextValue {
  const context = useContext(FlameContext);
  if (!context) {
    throw new Error("useFlame debe usarse dentro de FlameProvider");
  }
  return context;
}

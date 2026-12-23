import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fuentes auto-hospedadas: se empaquetan con tu sitio, sin pedirlas a Google
import "@fontsource-variable/martian-mono/wdth.css"; // wdth = incluye el eje de ANCHO
import "@fontsource-variable/ibm-plex-sans"; // solo grosores, para el texto de lectura
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

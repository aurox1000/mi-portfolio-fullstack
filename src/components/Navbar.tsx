import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {IconMoon, IconSun} from "@tabler/icons-react";



const links = [
              {to: "/", label: "Inicio", end: true},
              {to: "/projects", label: "Proyectos"},
              {to: "/about", label: "Sobre mí"}, 
            ];

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

    return (
    <nav className="flex items-center justify-between px-7 py-4 border-b border-border backdrop-blur-md">
      {/* Las llaves convierten "</>" en texto plano.
          Sin ellas, JSX intentaría leerlo como una etiqueta y rompería. */}
      <span className="font-mono text-[13px] tracking-[1px] text-accent-light">
        {"</> aurox1000"}
      </span>

      <div className="flex items-center gap-5.5 font-mono text-xs">
        {/* .map() transforma cada dato en un elemento JSX.
            3 objetos entran → 3 <NavLink> salen. */}
        {links.map((link) => (
          <NavLink
            key={link.to}            
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive
                ? "text-fg"
                : "text-muted hover:text-fg-soft transition-colors"
            }
          >
            {link.label}
          </NavLink>
        ))}

        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label={darkMode ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
          className="size-7.5 rounded-lg bg-surface border border-border text-accent-light inline-flex items-center justify-center hover:bg-surface-hover transition-colors"
        >
          {/* Ternario: sol cuando ya está oscuro, luna cuando está claro */}
          {darkMode ? <IconSun size={16} /> : <IconMoon size={16} />}
        </button>
      </div>
    </nav>
  );
}

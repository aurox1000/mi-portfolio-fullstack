import { useTheme } from "../../hooks/useTheme";
import { NavLink, Link } from "react-router-dom";
import { IconMoon, IconSun } from "@tabler/icons-react";
import Container from "./Container";

const links = [
  { to: "/", label: "Inicio", end: true },
  { to: "/projects", label: "Proyectos" },
  { to: "/about", label: "Sobre mí" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/80 backdrop-blur-md">
      <Container className="flex items-center justify-between py-4">
        <Link
          to="/"
          aria-label="Vicente Cortes, ir al inicio"
          className="font-mono text-label text-fg"
        >
          <span className="sm:hidden">VC</span>
          <span className="hidden sm:inline">Vicente Cortes</span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav
            aria-label="Principal"
            className="flex items-center gap-4 sm:gap-6 font-mono text-label"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  isActive
                    ? "text-fg underline decoration-accent decoration-2 underline-offset-8"
                    : "text-muted hover:text-fg-soft transition-colors"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
            }
            className="size-7.5 rounded-lg bg-surface border border-border text-accent-light inline-flex items-center justify-center hover:bg-surface-hover transition-colors"
          >
            {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>
        </div>
      </Container>
    </header>
  );
}

import { socials } from "../../data/socials";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex items-center justify-between py-6">
        <span className="font-mono text-label text-muted">
          © {new Date().getFullYear()} Vicente Cortes
        </span>

        <div className="-mr-2.5 flex gap-1 text-muted">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group inline-flex size-9 items-center justify-center rounded-lg hover:text-accent-light focus-visible:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors"
            >
              <Icon
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

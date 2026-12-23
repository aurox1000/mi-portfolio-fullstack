import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";
import Container from "./Container";

const socials = [
  {
    href: "https://github.com/aurox1000",
    label: "GitHub",
    Icon: IconBrandGithub,
  },
  {
    href: "https://www.linkedin.com/in/vicente-cortes-dev",
    label: "LinkedIn",
    Icon: IconBrandLinkedin,
  },
  {
    href: "https://wa.me/522217041087",
    label: "WhatsApp",
    Icon: IconBrandWhatsapp,
  },
];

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
              className="inline-flex size-9 items-center justify-center rounded-lg hover:text-accent-light transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

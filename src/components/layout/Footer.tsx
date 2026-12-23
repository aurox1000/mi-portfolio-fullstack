import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";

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
    <footer className="flex items-center justify-between px-7 py-6 border-t border-border">
      <span className="font-mono text-[11px] text-dim">
        © {new Date().getFullYear()} · construido con React + TS
      </span>

      <div className="flex gap-3.5 text-faint">
        {socials.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="hover:text-accent-light transition-colors"
          >
            <Icon size={17} />
          </a>
        ))}
      </div>
    </footer>
  );
}

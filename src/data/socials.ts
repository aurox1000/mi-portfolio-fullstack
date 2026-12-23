import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  type Icon,
} from "@tabler/icons-react";

export interface Social {
  href: string;
  label: string;
  Icon: Icon;
}

export const socials: Social[] = [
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

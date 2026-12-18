import GithubIcon from "@/components/icons/GithubIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export const site = {
  name: "Thatchidinma",
  fullName: "Ndukuba Nneoma Chidinma",
  description: "Frontend engineer with a particular interest in making things simple and automating daily tasks.",
  email: "chidinma@thatchidinma.com", // TODO: replace with your real address
  resume:
    "https://docs.google.com/document/d/1X7vVTADQPkBNKdf2hB_HtJcHNSZWrK1Tg_PMJ9FhDTM/edit?usp=sharing",
  projectsUrl: "https://thatchidinma-portfolio-new.vercel.app/projects",
} as const;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About Me", href: "#bio" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "Github", glyph: GithubIcon, href: "https://github.com/Thatchidinma" },
  { label: "Instagram", glyph: InstagramIcon, href: "https://www.instagram.com/thatchidinma/" },
  { label: "LinkedIn", glyph: LinkedInIcon, href: "https://www.linkedin.com/in/ndukubachidinma/" },
];

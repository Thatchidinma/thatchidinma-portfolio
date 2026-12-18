import { StaticImageData } from "next/image";
import GradificImg from "../../public/gradific_img.png";
import NwahiaImg from "../../public/nwahia-img.png";
import type { ComponentType, SVGProps } from "react";
import HTMLIcon from "@/components/icons/Html";
import CSSIcon from "@/components/icons/CSSIcon";
import JavascriptIcon from "@/components/icons/JavascriptIcon";
import TypescriptIcon from "@/components/icons/TypescriptIcon";
import { TailwindIcon } from "@/components/icons/TailwindCssIcon";
import ReactIcon from "@/components/icons/ReactIcon";
import NextJsIcon from "@/components/icons/NextjsIcon";
// import FirebaseIcon from "@/components/icons/FirebaseIcon";
import ReduxIcon from "@/components/icons/ReduxIcon";
import GitIcon from "@/components/icons/GitIcon";
import TanstackIcon from "@/components/icons/TanstackIcon";
import MongodbIcon from "@/components/icons/MongodbIcon";
import PythonIcon from "@/components/icons/PythonIcon";
import PostgresIcon from "@/components/icons/PostgresIcon";
import SqlIcon from "@/components/icons/SqlIcon";
import ExpressIcon from "@/components/icons/ExpressIcon";
import AwsIcon from "@/components/icons/AwsIcon";
import RenovaImg from "../../public/renova-img.png"
import CommunityShieldImg from "../../public/communityshield-img.png"

export const statement =
  "A Frontend engineer with a particular interest in making things simple and automating daily tasks.";

export const bio = {
  intro:
    "My name is Ndukuba Nneoma Chidinma. Creative by nature. Developer by design. Problem solver by obsession.",
  paragraphs: [
    "An all-around creative who lives at the intersection of “How does this work?”, “How can I do that?” and “How can I make it better?” I don’t just build websites; I build solutions.",
    "I have a major crush on simplicity and a mild obsession with automating daily tasks (because why do it twice when a script can do it forever?).",
    "What do I do when I’m not writing code? Hint: two things, and they both involve baking!",
  ],
};

export type Skill = {
  badge: string;
  name: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

export const skills: { inTheBag: Skill[]; exploring: Skill[] } = {
  inTheBag: [
    { badge: "H5", name: "HTML", icon: HTMLIcon },
    { badge: "C3", name: "CSS", icon: CSSIcon },
    { badge: "Tw", name: "TailwindCSS", icon: TailwindIcon },
    { badge: "JS", name: "JavaScript", icon: JavascriptIcon },
    { badge: "TS", name: "TypeScript", icon: TypescriptIcon },
    { badge: "Re", name: "React", icon: ReactIcon },
    { badge: "Nx", name: "Next.js", icon: NextJsIcon },
    // { badge: "Fb", name: "Firebase", icon: FirebaseIcon },
    { badge: "Gt", name: "Git", icon: GitIcon },
    // { badge: "Ax", name: "Axios" },
    { badge: "Rx", name: "Redux", icon: ReduxIcon },
    { badge: "T", name: "Tanstack", icon: TanstackIcon },
  ],
  exploring: [
    { badge: "RN", name: "React Native", icon: ReactIcon },
    { badge: "Mg", name: "MongoDB", icon: MongodbIcon },
    { badge: "Py", name: "Python", icon: PythonIcon },
    { badge: "Pg", name: "Postgres", icon: PostgresIcon },
    { badge: "SQ", name: "SQL", icon: SqlIcon },
    { badge: "Ex", name: "Express", icon: ExpressIcon },
    { badge: "AW", name: "AWS", icon: AwsIcon },
    { badge: "AI", name: "Artificial intelligence" },
  ],
};

export type Project = {
  title: string;
  label: string;
  description: string;
  stack: string[];
  href?: string;
  gradient: string;
  img?: StaticImageData | string;
};

export const projects: Project[] = [
  {
    title: "Nwahia",
    label: "Web app",
    href: "https://nwahia.com",
    stack: ["TypeScript", "Next.js", "Redux"],
    description:
      "A platform as a service that helps businesses use social media to sell products and provide customer support. It integrates AI capabilities to learn and interact seamlessly with customers and businesses alike.",
    gradient: "linear-gradient(145deg,#1d1d1b,#44423e)",
    img: NwahiaImg,
  },
  {
    title: "Renova Africa",
    label: "Web app",
    href: "https://renovaafrica.com",
    stack: ["TypeScript", "Next.js", "TanStack", "Shadcn"],
    description:
      "Renova Africa connects individuals, businesses, recyclers, NGOs, and sustainability partners in one digital ecosystem, transforming waste into value through seamless collection, trading, recycling, and measurable environmental impact.",
    gradient: "linear-gradient(145deg,#2c2b29,#6a6761)",
    img: RenovaImg,
  },
  {
    title: "Community Shield africa",
    label: "Web dashboard",
    href: "https://communityshield.africa/",
    stack: ["TypeScript", "Next.js", "TanStack", "Shadcn"],
    description:
      "Community Shield is an integrated Security Coordination and Incident Management Platform designed to modernize how gated communities, residential estates, and corporate compounds manage safety, access control, and emergency response.",
    gradient: "linear-gradient(145deg,#55524c,#191917)",
    img: CommunityShieldImg,
  },
  {
    title: "Gradific",
    label: "Web",
    href: "https://gradific.com/",
    stack: ["TypeScript", "Next.js", "TanStack", "Shadcn"],
    description:
      "Gradific is a comprehensive tool designed to simplify assignment creation, submission, grading, and path creation. It’s built to enhance productivity and engagement for users across roles.",
    gradient: "linear-gradient(145deg,#77746d,#1d1d1b)",
    img: GradificImg,
  },
];

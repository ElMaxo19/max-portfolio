import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiHtml5,
  SiCss,
  SiJavascript,
} from "react-icons/si";
import { Technology } from "./types";

export const defaultTechnologies: Technology[] = [
  {
    id: "1",
    name: "Html",
    icon: <SiHtml5 className="text-[#E34F26]" />,
    color: "#E34F26",
  },
  {
    id: "2",
    name: "Css",
    icon: <SiCss className="text-[#A855F7]" />,
    color: "#A855F7",
  },
  {
    id: "3",
    name: "Javascript",
    icon: <SiJavascript className="text-[#F7DF1E]" />,
    color: "#F7DF1E",
  },
  {
    id: "4",
    name: "React",
    icon: <SiReact className="text-[#61DAFB]" />,
    color: "#61DAFB",
  },
  {
    id: "5",
    name: "Next.js",
    icon: <SiNextdotjs className="text-foreground" />,
  },
  {
    id: "6",
    name: "Tailwind",
    icon: <SiTailwindcss className="text-[#06B6D4]" />,
    color: "#06B6D4",
  },
  {
    id: "7",
    name: "TypeScript",
    icon: <SiTypescript className="text-[#3178C6]" />,
    color: "#3178C6",
  },
  {
    id: "8",
    name: "Node.js",
    icon: <SiNodedotjs className="text-[#339933]" />,
    color: "#339933",
  },
  {
    id: "9",
    name: "Python",
    icon: <SiPython className="text-[#3776AB]" />,
    color: "#3776AB",
  },
  {
    id: "10",
    name: "PostgreSQL",
    icon: <SiPostgresql className="text-[#4169E1]" />,
    color: "#4169E1",
  },
];

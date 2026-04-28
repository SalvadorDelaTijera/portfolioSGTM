import { StackItem } from "@/types";

import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiExpress,
  SiTypeorm,
  SiVite,
} from "react-icons/si";

export const stack: StackItem[] = [
  { name: "React", icon: SiReact, cat: "Frontend", c1: "#0ea5e9", c2: "#2dd4bf", text: "#e0f9ff" },
  { name: "TypeScript", icon: SiTypescript, cat: "Language", c1: "#3b82f6", c2: "#6366f1", text: "#dbeafe" },
  { name: "Next.js", icon: SiNextdotjs, cat: "Framework", c1: "#a3a3a3", c2: "#525252", text: "#f9fafb" },
  { name: "Tailwind", icon: SiTailwindcss, cat: "Styles", c1: "#06b6d4", c2: "#0891b2", text: "#cffafe" },
  { name: "Node.js", icon: SiNodedotjs, cat: "Backend", c1: "#22c55e", c2: "#16a34a", text: "#dcfce7" },
  { name: "NestJS", icon: SiNestjs, cat: "Backend", c1: "#f43f5e", c2: "#e11d48", text: "#ffe4e6" },
  { name: "PostgreSQL", icon: SiPostgresql, cat: "Database", c1: "#3b82f6", c2: "#1d4ed8", text: "#dbeafe" },
  { name: "MongoDB", icon: SiMongodb, cat: "Database", c1: "#4ade80", c2: "#16a34a", text: "#dcfce7" },
  { name: "Docker", icon: SiDocker, cat: "DevOps", c1: "#38bdf8", c2: "#0284c7", text: "#e0f2fe" },
  { name: "Express", icon: SiExpress, cat: "Backend", c1: "#a3a3a3", c2: "#525252", text: "#f5f5f5" },
  { name: "TypeORM", icon: SiTypeorm, cat: "ORM", c1: "#fb7185", c2: "#e11d48", text: "#ffe4e6" },
  { name: "Vite", icon: SiVite, cat: "Tooling", c1: "#a78bfa", c2: "#7c3aed", text: "#ede9fe" },
];
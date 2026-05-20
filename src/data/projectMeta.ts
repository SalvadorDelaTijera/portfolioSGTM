import type { ProjectMeta } from "@/types";

export const defaultProjectMeta: ProjectMeta = {
  accent: "#a78bfa",
  url: "proyecto.vercel.app",
  fallbackBg: "#1a0f3d",
};

export const projectMetaMap: Record<string, ProjectMeta> = {
  RetroGarage: {
    accent: "#fff200",
    url: "retrogarage.vercel.app",
    screenshot: "/images/etrogarage.webp",
    fallbackBg: "#2a1f0a",
  },
  "Be Livign": {
    accent: "#ff54a4",
    url: "https://beliving.vercel.app/",
    screenshot: "/images/eliving.webp",
    fallbackBg: "#1f0a10",
  },
  "Hospital Manager": {
    accent: "#22d3ee",
    url: "hospitalmanager.app",
    fallbackBg: "#061820",
  },
  "Classroom Platform": {
    accent: "#f59e0b",
    url: "classroom.vercel.app",
    fallbackBg: "#1f1500",
  },
  "EcoRed": {
    accent: "#f59e0b",
    url: "classroom.vercel.app",
    fallbackBg: "#1f1500",
  },
};

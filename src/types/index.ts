import { IconType } from "react-icons";
export type StackCategory = "frontend" | "backend" | "language" | "design" | "tools" | "deploy" | "animación";
import type { ReactNode } from "react";
export type StackItem = {
  name: string;
  icon: IconType;
  cat: string;
  c1: string;
  c2: string;
  text: string;
};


export interface Project {
  title: string;
  desc: string;
  tech: string[];
  emoji: string;
  color: string;
  size: "featured" | "normal" | "half";
  problem: string;
  solution: string;
  decisions: string[];
  link: string;
}

export interface ProjectMeta {
  accent: string;
  url: string;
  screenshot?: string;
  fallbackBg: string;
}

export interface ExperienceItem {
  date: string;
  role: string;
  company: string;
  desc: string;
  tech: string[];
}

interface Social {
  label: string;
  tag:   string;
  href:  string;
  accent: string;
  icon:  ReactNode;
}

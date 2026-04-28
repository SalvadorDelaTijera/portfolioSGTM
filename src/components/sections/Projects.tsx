"use client";
import { useState } from "react";
import { projects } from "@/data/proyects";
import { CaseStudyModal } from "@/components/ui/CaseStudyModal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { Project } from "@/types";
import Carousel from "../Carousel";

const PER_PAGE = 4;

interface ProjectMeta {
  accent: string;
  url: string;
  screenshot?: string;
  fallbackBg: string;
}

const metaMap: Record<string, ProjectMeta> = {
  "RetroGarage": {
    accent: "#fff200",
    url: "retrogarage.vercel.app",
    screenshot: "/images/etrogarage.webp",
    fallbackBg: "#2a1f0a",
  },
  "Punto POS": {
    accent: "#f43f5e",
    url: "puntopos.vercel.app",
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
};

const ProjectCard = ({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) => {
  const meta = metaMap[project.title] ?? {
    accent: "#a78bfa",
    url: "proyecto.vercel.app",
    fallbackBg: "#1a0f3d",
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer"
      style={{ perspective: "1200px" }}
    >
      <div
        className="
          relative rounded-2xl p-[1px] transition-all duration-500
          group-hover:[transform:rotateY(-3deg)_rotateX(2deg)] group-hover:shadow-2xl
          from-white/[0.06] to-white/[0.02]
        "
        style={{
          transformStyle: "preserve-3d",
          boxShadow: `0 4px 20px -5px ${meta.accent}15, 0 0 0 1px ${meta.accent}10`,
        }}
      >
        <div className="relative rounded-2xl bg-[#0c0c18] overflow-hidden">
          <div className="relative h-48 overflow-hidden">
            {meta.screenshot ? (
              <img
                src={meta.screenshot}
                alt={project.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-05"
                style={{
                  filter: "grayscale(1) brightness(0.7) contrast(1.2)",
                  opacity: 0.85,
                }}
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-5xl transition-all duration-700 grayscale group-hover:grayscale-0"
                style={{ background: meta.fallbackBg }}
              >
                {project.emoji}
              </div>
            )}

            {/* Overlay desaparece en hover para mostrar el color real */}
            <div
              className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-0"
              style={{ backgroundColor: meta.accent }}
            />
          </div>

          <div className="p-5 space-y-3">
            <div className="w-8 h-px" style={{ backgroundColor: meta.accent }} />

            <div className="flex flex-wrap gap-2">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono tracking-widest uppercase opacity-50 transition-opacity group-hover:opacity-80"
                  style={{ color: meta.accent }}
                >
                  {t}
                </span>
              ))}
            </div>

            <h3 className="text-xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
              {project.title}
            </h3>

            <p className="text-xs leading-relaxed text-white/40 group-hover:text-white/60 transition-colors line-clamp-2">
              {project.desc}
            </p>

            <div className="flex items-center justify-between pt-2">
              <span
                className="text-[10px] font-mono tracking-[0.2em] uppercase opacity-0 group-hover:opacity-40 transition-all duration-300"
                style={{ color: meta.accent }}
              >
                Explorar
              </span>
              <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white group-hover:border-white/30 transition-all duration-300 group-hover:scale-110">
                →
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-t from-transparent via-white/[0.02] to-white/[0.04]" />
      </div>
    </div>
  );
};

export const Projects = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [page, setPage] = useState(0);
  const ref = useScrollReveal();

  const totalPages = Math.ceil(projects.length / PER_PAGE);
  const paginated = projects.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <>
      <section id="projects" className="px-12 py-20" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto" ref={ref}>

          {/* Eyebrow */}
          <div className="reveal flex items-center gap-3 mb-1.5">
            <span className="w-5 h-px bg-[#0057FF]" />
            <span className="font-mono text-[10px] text-[#FFED4B] tracking-[.25em] uppercase">
              Trabajo seleccionado
            </span>
          </div>
    
          {/* Header + paginación */}
          <div className="reveal flex justify-between items-end flex-wrap gap-4 mb-6">
            <h2
              className="font-display leading-none text-[var(--text)]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Proyectos
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="w-7 h-7 rounded-full border border-white/10 text-[#5a5a80] text-sm flex items-center justify-center transition-all duration-200 hover:border-violet-400 hover:text-violet-400 disabled:opacity-20 disabled:cursor-not-allowed"
              >
                ←
              </button>
              <span className="font-mono text-[10px] tracking-[.15em] text-[#3a3a5c]">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="w-7 h-7 rounded-full border border-white/10 text-[#5a5a80] text-sm flex items-center justify-center transition-all duration-200 hover:border-violet-400 hover:text-violet-400 disabled:opacity-20 disabled:cursor-not-allowed"
              >
                →
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-3">
            {paginated.map((p) => (
              <ProjectCard
                key={p.title}
                project={p}
                onClick={() => setActiveProject(p)}
              />
            ))}
          </div>

          {/* Dots */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-1.5 mt-5">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    i === page ? "bg-violet-400 scale-125" : "bg-white/10 hover:bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};
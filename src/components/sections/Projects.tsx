"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/proyects";
import { defaultProjectMeta, projectMetaMap } from "@/data/projectMeta";
import { CaseStudyModal } from "@/components/ui/CaseStudyModal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { Project } from "@/types";

const PER_PAGE = 3;

const ProjectCard = ({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) => {
  const meta = projectMetaMap[project.title] ?? defaultProjectMeta;

  return (
    <article
      onClick={onClick}
      className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-[#2a2d45] bg-[#0f1324] transition-all duration-500 hover:-translate-y-1"
      style={{ boxShadow: `0 18px 45px -30px ${meta.accent}35` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(120% 80% at 50% 0%, ${meta.accent}22 0%, transparent 60%)` }}
      />

      <div className="relative h-52 overflow-hidden">
        {meta.screenshot ? (
          <img
            src={meta.screenshot}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-6xl"
            style={{ background: meta.fallbackBg }}
          >
            {project.emoji}
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0f1d]/85 to-transparent" />
      </div>

      <div className="relative z-10 p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-[1.1rem] font-semibold tracking-tight text-[var(--text)]">{project.title}</h3>
          <span
            className="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase"
            style={{ borderColor: `${meta.accent}99`, color: meta.accent }}
          >
            Proyecto
          </span>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text2)]">{project.desc}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-md border border-[#323759] bg-[#171b31] px-2 py-1 font-mono text-[10px] tracking-[0.11em] text-[#c2caeb] uppercase"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#2a2d45] pt-3.5">
          <span className="font-mono text-[11px] tracking-[0.15em] text-[#8a92b8] uppercase">Abrir caso</span>
          <span className="text-lg text-[#dce2ff] transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>
    </article>
  );
};

export const Projects = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [page, setPage] = useState(0);
  const ref = useScrollReveal();

  const totalPages = Math.ceil(projects.length / PER_PAGE);

  const pages = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) =>
      projects.slice(i * PER_PAGE, i * PER_PAGE + PER_PAGE),
    );
  }, [totalPages]);

  const progress = useMemo(() => {
    if (totalPages <= 1) return 100;
    return ((page + 1) / totalPages) * 100;
  }, [page, totalPages]);

  const goPrev = () => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goNext = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <>
      <section id="projects" className="px-6 py-20 md:px-12" style={{ background: "var(--bg)" }}>
        <div className="mx-auto max-w-7xl" ref={ref}>
          <div className="reveal mb-1.5 flex items-center gap-3">
            <span className="h-px w-5 bg-[#0057FF]" />
            <span className="font-mono text-sm tracking-[.25em] text-[#FFED4B] uppercase">
              Trabajo seleccionado
            </span>
          </div>

          <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-5">
            <h2
              className="font-display leading-none text-[var(--text)]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Proyectos
            </h2>

            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                aria-label="Página anterior"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#3a4168] bg-[#141938] text-[#b8c4ff] transition-all duration-300 hover:border-[#6f7dbe] hover:text-white"
              >
                ←
              </button>
              <button
                onClick={goNext}
                aria-label="Página siguiente"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#3a4168] bg-[#141938] text-[#b8c4ff] transition-all duration-300 hover:border-[#6f7dbe] hover:text-white"
              >
                →
              </button>
              <span className="ml-1 font-mono text-[11px] tracking-[0.18em] text-[#9ca6d8]">
                {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-2xl">
            <div
              className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(calc(-${page} * (100% + 1.5rem)))` }}
            >
              {pages.map((group, groupIndex) => (
                <div key={groupIndex} className="grid w-full min-w-[100%] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((p) => (
                    <ProjectCard key={p.title} project={p} onClick={() => setActiveProject(p)} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="reveal mt-6 space-y-3">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#232949]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0057FF] via-[#5e89ff] to-[#FFED4B] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  aria-label={`Ir a la página ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? "w-8 bg-[#5e89ff]" : "w-3 bg-[#39416c] hover:bg-[#55619f]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};

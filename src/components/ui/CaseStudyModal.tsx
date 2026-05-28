"use client";
import { useEffect } from "react";
import type { Project } from "@/types";

interface Props { project: Project | null; onClose: () => void; }

export const CaseStudyModal = ({ project, onClose }: Props) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (project) { document.body.style.overflow = "hidden"; window.addEventListener("keydown", onKey); }
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-8"
      style={{ background: "rgba(0,0,0,.85)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-12 border border-[var(--border2)]"
        style={{ background: "var(--bg2)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-md border border-[var(--border)] text-[var(--text2)] hover:border-rose-500 hover:text-rose-400 transition-all bg-transparent cursor-pointer flex items-center justify-center text-sm"
        >✕</button>

        <div className="font-mono text-[10px] text-emerald-400 tracking-[.15em] uppercase mb-3">Caso de estudio.</div>
        <h3 className="font-display text-[3.5rem] leading-none text-[var(--text)] mb-6">{project.title}</h3>

        <div className="flex flex-wrap gap-2 mb-10">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[.65rem] border border-[var(--border2)] text-[var(--text3)] px-2 py-1 rounded uppercase tracking-[.06em]">{t}</span>
          ))}
        </div>

        <div className="space-y-8">
          {[
            { label: "El problema",  body: project.problem },
            { label: "La solución",  body: project.solution },
          ].map(({ label, body }) => (
            <div key={label}>
              <h4 className="font-mono text-[.75rem] text-violet-400 tracking-[.15em] uppercase mb-3 pb-3 border-b border-[var(--border)]">{label}</h4>
              <p className="text-[.9rem] text-[var(--text2)] leading-relaxed">{body}</p>
            </div>
          ))}

          <div>
            <h4 className="font-mono text-[.75rem] text-violet-400 tracking-[.15em] uppercase mb-3 pb-3 border-b border-[var(--border)]">Decisiones de diseño</h4>
            <div className="space-y-3 mt-4">
              {project.decisions.map((d, i) => (
                <div key={i} className="border-l-2 border-violet-500 pl-4 py-2 rounded-r-lg text-[.85rem] text-[var(--text2)] leading-relaxed" style={{ background: "var(--surface)" }}>{d}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-8 py-[.85rem] rounded-lg text-[.82rem] tracking-[.1em] uppercase no-underline transition-all">Ver proyecto →</a>
        </div>
      </div>
    </div>
  );
};

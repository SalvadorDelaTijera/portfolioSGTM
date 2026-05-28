"use client";
import { experience } from "@/data/experience";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Experience = () => {
  const ref = useScrollReveal();
  return (
    <section
      id="experience"
      className="px-6 py-4"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-4xl mx-auto" ref={ref}>
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#0057FF]" />
          <span className="font-mono text-md text-[#FFED4B] tracking-[.2em] uppercase">
            Trayectoria
          </span>
        </div>
        <h2
          className="reveal font-display leading-none text-[var(--text)] mb-16"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          Experiencia
        </h2>
        <div className="relative">
          <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-violet-500 to-transparent" />
          <div className="space-y-12">
            {experience.map((item, i) => (
              <div
                key={i}
                className="reveal relative pl-10"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div
                  className="absolute left-[-4px] top-1.5 w-[9px] h-[9px] rounded-full bg-violet-500"
                  style={{
                    boxShadow:
                      "0 0 0 3px var(--bg), 0 0 0 5px rgba(108,99,255,.3)",
                  }}
                />
                <div className="font-mono text-[.7rem] text-emerald-400 tracking-[.12em] uppercase mb-2">
                  {item.date}
                </div>
                <div className="text-[1.1rem] font-medium text-[var(--text)] mb-1">
                  {item.role}
                </div>
                <div className="text-[.9rem] text-violet-400 mb-4">
                  {item.company}
                </div>
                <p className="text-[.85rem] text-[var(--text2)] leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[.6rem] border border-[var(--border2)] text-[var(--text3)] px-2 py-0.5 rounded uppercase tracking-[.06em]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

<div className="reveal flex items-center gap-3 mb-2">
  <span className="w-6 h-px bg-[#0057FF]" />
  <span className="font-mono text-md text-[#FFED4B] tracking-[.2em] uppercase">
    Sobre mí
  </span>
</div>;

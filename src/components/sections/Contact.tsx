"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const socials = [
  {
    label: "SalvadorDelaTijera",
    tag: "Código",
    href: "https://github.com/SalvadorDelaTijera",
    accent: "#a78bfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    ),
  },
  {
    label: "salvadordelatijera",
    tag: "Perfil",
    href: "https://www.linkedin.com/in/salvadordelatijera/",
    accent: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "salvagerar@gmail.com",
    tag: "Directo",
    href: "mailto:salvagerar@gmail.com",
    accent: "#4ade80",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
];

export const Contact = () => {
  const ref = useScrollReveal();

  return (
    <section
      id="contact"
      className="py-12"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          <div className="flex flex-col gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center rounded-2xl overflow-hidden border border-white/[.06] bg-[#111118] transition-transform duration-300 ease-out hover:translate-x-1.5 group"
                style={{ "--accent": s.accent } as React.CSSProperties}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center flex-shrink-0 bg-[#1a1a28] transition-colors duration-300 group-hover:bg-[var(--accent)]"
                  style={{ color: s.accent }}
                >
                  <div className="transition-colors duration-300 group-hover:text-white">
                    {s.icon}
                  </div>
                </div>

                <span className="flex-1 px-4 font-mono text-[.78rem] tracking-[.08em] uppercase text-[#a0a0c0] transition-colors duration-300 group-hover:text-white">
                  {s.label}
                </span>

                <span
                  className="px-3.5 font-mono text-[.55rem] uppercase tracking-[.15em] opacity-60 flex-shrink-0"
                  style={{ color: s.accent }}
                >
                  {s.tag}
                </span>

                <div className="w-10 h-14 flex items-center justify-center text-white text-lg flex-shrink-0 opacity-0 -translate-x-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  →
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="reveal flex items-center gap-2 mb-2">
              <span className="w-6 h-px bg-[#0057FF]" />
              <span className="font-mono text-md text-[#FFED4B] tracking-[.2em] uppercase">
                Hablemos
              </span>
            </div>

            <h2
              className="font-display leading-none text-[var(--text)]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              ¿Tienes una idea o proyecto <br />
              <span className="bg-gradient-to-r from-[#3EA6FF] to-[#9B5DE5] bg-clip-text text-transparent">
                que quieras llevar al siguiente nivel
              </span>
              ?
            </h2>

            <p className="reveal text-[#C3C3C3] text-lg leading-[1.8] max-w-lg">
              Estoy disponible para{" "}
              <strong className="text-[#FFED4B]">
                proyectos freelance, colaboraciones y posiciones full-time.
              </strong>{" "}
              Construyamos algo increíble juntos.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
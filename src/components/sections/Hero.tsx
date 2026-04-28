"use client";
import { useEffect, useRef } from "react";
import TextType from "../TextType";
import GradientText from "../GradientText";
import StarBorder from "../StarBorder";
import LetterGlitch from "../LetterGlitch";
import BackgroundWrapper from "../ui/Background";


export const Hero = () => {
  const tagRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    [tagRef, headlineRef, subRef, asideRef, ctaRef].forEach((r, i) => {
      const el = r.current;
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(32px)";
      el.style.filter = "blur(6px)";
      setTimeout(
        () => {
          if (!el) return;
          el.style.transition =
            "opacity .8s ease, transform .8s ease, filter .8s ease";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          el.style.filter = "blur(0)";
        },
        120 + i * 160,
      );
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end px-12 pb-24 overflow-hidden "
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 110% 30%, rgba(108,99,255,0.12) 0%, transparent 70%),
          radial-gradient(ellipse 50% 40% at -10% 80%, rgba(255,107,107,0.08) 0%, transparent 60%),
          var(--bg)
        `,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-22">
        {/* --------- Título izq --------- */}
        <h1
          ref={headlineRef}
          className="font-display leading-[.88] tracking-[-0.01em] text-[var(--text)]"
          style={{ fontSize: "clamp(5rem, 13vw, 13rem)" }}
        >
          Front
          <GradientText
            colors={["#5227FF", "#fff700", "#8402ff"]}
            animationSpeed={6}
            showBorder={false}
            className="!block !m-0 !p-0 !leading-none !tracking-[-0.01em]"
          >
            END
          </GradientText>
          Dev
        </h1>

        {/* --------- Aside der --------- */}
        <aside className="flex flex-col items-center col-span-2 justify-center pt-20 ">
          {/* Imagen + texto flotando al costado */}
          <div className="flex items-center justify-center gap-14 h-full ">
            {/* Viñetas a la izquierda de la imagen */}
            <ul className="flex flex-col gap-4 pt-4 font-mono text-xs text-[var(--text2)] tracking-wide">
              <h2 className="font-mono text-3xl text-[#FFED4B] tracking-widest text-righ block h-[60px] mb-6">
                <TextType
                  text={["SALVADOR\nDE LA TIJERA"]}
                  typingSpeed={95}
                  pauseDuration={2500}
                  showCursor
                  cursorCharacter="_"
                  deletingSpeed={50}
                />
              </h2>
              <li className="flex items-start gap-2">
                <span className="text-[#3EA6FF] text-lg">▸</span>
                <span className="text-lg">React · Next.js · TypeScript</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9B5DE5] text-lg">▸</span>
                <span className="text-lg">Tailwind CSS · UI Design</span>
              </li>

              <li className="flex items-start gap-2 mt-4 border-t border-[var(--border2)] pt-4 text-lg">
                <span className="text-[var(--text3)] ">
                  Creo en aprender haciendo.
                  <br />
                  Equivocarme, ajustar y volver
                  <br />a intentar es mi proceso.
                </span>
              </li>
            </ul>

            {/* Imagen  / nombre*/}
            <div className="flex flex-col items-end ">
              <img
                src="/images/fotoPortfolio.webp"
                alt="Retrato"
                className="w-96 aspect-[3/4] object-cover pr-8"
              />
            </div>
          </div>
        </aside>
      </div>
      <p
        ref={subRef}
        className="max-w-xl text-[var(--text2)] text-lg leading-relaxed mb-12"
      >
        Desarrollador FrontEnd, combinando narrativa visual con tecnología para
        crear experiencias digitales.
      </p>

      <div ref={ctaRef} className="flex items-center gap-4 flex-wrap">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 bg-gradient-to-br from-[#FFD700] to-[#FF9500] text-[#1a0f00] px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:brightness-110 transition-all"
        >
          Ver proyectos →
        </a>
        <StarBorder
          as="a" 
          className=" bg-transparent"
          color="yellow"
          speed="5s"
          href="#contact"
        >
          Hablemos
        </StarBorder>
      </div>

      <div className="absolute bottom-12 right-12 hidden md:flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse" />
        <span
          className="font-mono text-[10px] text-[var(--text3)] tracking-[.15em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          scroll
        </span>
      </div>
    </section>
  );
};

/**
 * <h2 className="font-mono text-3xl text-[#FFED4B] tracking-widest text-righ pb-4">
                SALVADOR <br />DE LA TIJERA
              </h2>
 */

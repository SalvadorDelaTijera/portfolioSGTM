"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import DecryptedText from "../DecryptedText";

export const About = () => {
  const ref = useScrollReveal();
  return (
    <section
      id="about"
      className="px-6 py-4"
      style={{ background: "var(--bg2)" }}
    >
      <div
        ref={ref}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center"
      >
        <div>
          <div className="reveal flex items-center gap-3 mb-2">
            <span className="w-6 h-px bg-[#0057FF]" />
            <span className="font-mono text-md text-[#FFED4B] tracking-[.2em] uppercase">
              Sobre mí
            </span>
          </div>
          <h2
            className="font-display leading-none text-[var(--text)] "
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Frontend enfocado en experiencia, detalle y código limpio.
            <br />
          </h2>
          <p className="reveal text-[#C3C3C3] text-xl leading-[1.8] max-w-lg">
            Combinando{" "}
            <strong className="text-[#FFED4B] font-normal ">
              {" "}
              narrativa visual,
            </strong>{" "}
            con tecnología para crear{" "}
            <strong className="text-[#FFED4B] font-normal">
              nuevas{" "}
            </strong>{" "}
            y mejores{" "}
            <strong className="text-[#FFED4B] font-normal">
              experiencias digitales.
            </strong>
          </p>
        </div>
        <div className="vertical-align: middle text-align: center">
          <article className="">
            <DecryptedText
              text="Construyendo mi camino como desarrollador frontend,
                trabajando y aprendiendo al mismo tiempo. Me motiva crear
                productos web que no solo funcionen, sino que estén bien pensados
                desde el diseño hasta la estructura del código. Cuidando 
                los detalles, entendiendo cómo interactúan las personas con una
                interfaz para encontrar la forma más clara y ordenada de resolver un
                problema. Para mí, el frontend no es solo que algo se vea bien,
                sino que tenga sentido, fluya y esté bien construido por dentro."
                speed={1}
                maxIterations={1}
                characters="ABCD1234!?"
                className="revealed"
                parentClassName="all-letters"
                encryptedClassName="encrypted"
                />
          </article>
        </div>
          
      </div>
    </section>
  );
};

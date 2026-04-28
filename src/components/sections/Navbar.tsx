"use client";
import { useTheme } from "@/hooks/usetheme";
import { useEffect, useState } from "react";
import SplitText from "../SplitText";

const navLinks = [
  { href: "#about", label: "Sobre mí" },
  { href: "#projects", label: "Proyectos" },
  { href: "#contact", label: "Contacto" },
];

export const Navbar = () => {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 z-[200] h-[2px] bg-gradient-to-r from-violet-500 to-rose-500 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-12 py-5 transition-all duration-300 ${scrolled ? "bg-[var(--bg)]/80 backdrop-blur-xl]" : "bg-transparent"}`}
      >
        <SplitText
          text="Salvador De La Tijera / Web Developer"
          className="text-lg text-[#FFED4B] font-semibold text-center"
          delay={220}
          duration={1.25}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />
        <ul className="flex items-center gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[11px] tracking-[.12em] uppercase text-[var(--text2)] hover:text-[var(--text)] transition-colors no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={toggle}
              className="text-[11px] tracking-[.08em] border border-[var(--border2)] text-[var(--text2)] px-3 py-2 rounded-md hover:border-[#0057FF]  hover:text-[#0057FF] transition-all bg-transparent cursor-pointer"
            >
              {theme === "dark" ? "◑" : "◐"} Tema
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
};

"use client";
import { useEffect, useRef } from "react";

export const CustomCursor = () => {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.12); ringY = lerp(ringY, mouseY, 0.12);
      ring.style.left = `${ringX}px`;   ring.style.top  = `${ringY}px`;
      raf = requestAnimationFrame(animate);
    };
    const enlarge = () => { ring.style.width = "48px"; ring.style.height = "48px"; dot.style.opacity = "0"; };
    const shrink  = () => { ring.style.width = "32px"; ring.style.height = "32px"; dot.style.opacity = "1"; };

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", enlarge);
      el.addEventListener("mouseleave", shrink);
    });
    raf = requestAnimationFrame(animate);
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="fixed pointer-events-none z-[9999] w-[6px] h-[6px] bg-[#FFED4B] rounded-full -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200" />
      <div ref={ringRef} className="fixed pointer-events-none z-[9998] w-8 h-8 border border-[#0057FF] rounded-full -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-200" />
    </>
  );
};
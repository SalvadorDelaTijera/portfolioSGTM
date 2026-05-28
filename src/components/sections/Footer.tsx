export const Footer = () => (
  <footer className="flex items-center justify-between px-12 py-8" style={{ background: "var(--bg2)" }}>
    <span className="font-display text-xl text-[#FFED4B]">ST</span>
    <span className="font-mono text-[.72rem] bg-gradient-to-r from-[#3EA6FF] to-[#9B5DE5] bg-clip-text text-transparent">© {new Date().getFullYear()} — Diseño y desarrollo - Salvador De la Tijera </span>
    <span className="font-mono text-[.72rem] text-[#FFED4B]">Next.js · TypeScript · Tailwind</span>
  </footer>
);
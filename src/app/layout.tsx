import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, DM_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";


const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const dmSans    = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const dmMono    = DM_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Portfolio — Frontend Developer",
  description: "Frontend developer especializado en Next.js, TypeScript y Tailwind CSS con fuerte background en diseño UI/UX.",
  openGraph: {
    title: "Portfolio — Frontend Developer",
    description: "Construyo interfaces digitales con obsesión por el detalle.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="dark" className={cn(bebasNeue.variable, dmSans.variable, dmMono.variable, "font-sans")}>
        
      <body>
        {children}
        </body>
    </html>
  );
}
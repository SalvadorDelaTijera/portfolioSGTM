import { Navbar }        from "@/components/sections/Navbar";
import { Hero }          from "@/components/sections/Hero";
import { About }         from "@/components/sections/About";
import { Projects }      from "@/components/sections/Projects";
import { Experience }    from "@/components/sections/Experience";
import { Contact }       from "@/components/sections/Contact";
import { Footer }        from "@/components/sections/Footer";
import { CustomCursor }  from "@/components/ui/CustomCursor";
import StackCarousel from "@/components/sections/StackCarousel";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <StackCarousel/>
        <Projects />
        {/*<Experience/>*/}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

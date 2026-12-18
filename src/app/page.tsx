import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FlipPortrait } from "@/components/FlipPortrait";
import { Bio } from "@/components/sections/Bio";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Statement } from "@/components/sections/Statement";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Bio />
      <FlipPortrait src="/portrait.jpeg" alt={`Portrait of ${site.name}`} />
      <Statement />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

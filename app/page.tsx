import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Beyond } from "@/components/sections/Beyond";
import { HowIWork } from "@/components/sections/HowIWork";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <HowIWork />
      <Beyond />
      <Contact />
    </main>
  );
}

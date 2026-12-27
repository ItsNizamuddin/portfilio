import { Hero } from "@/components/Hero";
import { About, Contact, Experience, Projects, Stack, Work } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Projects />
      <Stack />
      <Experience />
      <Contact />
    </>
  );
}

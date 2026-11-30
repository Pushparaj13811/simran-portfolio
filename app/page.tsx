import Cover from "@/components/Cover";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Showreel from "@/components/Showreel";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import { About, Experience, Thinking, Cases, Approach } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <Cover />
      <Nav />
      <main>
        <Hero />
        <Showreel />
        <About />
        <Experience />
        <Thinking />
        <Services />
        <Portfolio />
        <Cases />
        <Approach />
      </main>
      <Contact />
    </>
  );
}

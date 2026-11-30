import Cover from "@/components/Cover";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Showreel from "@/components/Showreel";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import { About, Story, Lenses, Work, Approach } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <Cover />
      <Nav />
      <main>
        <Hero />
        <Showreel />
        <About />
        <Story />
        <Lenses />
        <Services />
        <Portfolio />
        <Work />
        <Approach />
      </main>
      <Contact />
    </>
  );
}

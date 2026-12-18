import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero/Hero";
import About from "@/sections/About/About";
import Education from "@/sections/Education/Education";
import Project from "@/sections/Project/Project";
import Contact from "@/sections/Contact/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Project />
      <Contact />
    </main>
  );
}
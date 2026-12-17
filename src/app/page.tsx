import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero/Hero";
import About from "@/sections/About/About";
import Education from "@/sections/Education/Education";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Education />
    </main>
  );
}
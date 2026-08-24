import MouseGlow from "@/components/MouseGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <MouseGlow />
      <Navbar />
      <Hero />
      <About />
      <Research />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}

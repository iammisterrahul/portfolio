import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/ui/Background";
import ScrollProgress from "./components/ui/ScrollProgress";
import PointerEffects from "./components/ui/PointerEffects";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Background />
      <PointerEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

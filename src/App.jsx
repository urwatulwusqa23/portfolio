import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import BeyondTheCode from "./components/BeyondTheCode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Experience />
        <Leadership />
        <Skills />
        <Projects />
        <BeyondTheCode />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}

export default App;

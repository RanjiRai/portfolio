import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import { About, Experience, Features, Footer, Hero, Projects, Skills } from "./components/Sections";
import { ArrowUpIcon } from "./components/Icons";
import { useReveal, useTheme } from "./hooks";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [showTop, setShowTop] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Navbar theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero />
        <Features />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <a href="#home" className={`to-top ${showTop ? "show" : ""}`} aria-label="Back to top">
        <ArrowUpIcon />
      </a>
    </>
  );
}

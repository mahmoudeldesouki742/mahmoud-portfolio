import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import Navbar from "../components/layout/Navbar";
import Hero from "../sections/Hero/Hero";
import About from "../sections/About/About";
import Expertise from "../sections/Expertise/Expertise";
import Projects from "../sections/Projects/Projects";
import Contact from "../sections/Contact/Contact";
import ParticleField from "../components/animations/ParticleField";
import Experience from "../sections/Experience/Experience";

export default function App() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ParticleField />
      <Navbar />
      <main><Hero /><About /><Expertise /><Projects /><Experience /><Contact /></main>
    </MotionConfig>
  );
}

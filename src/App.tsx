import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Intro from "./components/Intro";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import About from "./components/About";
import Stack from "./components/Stack";
import Process from "./components/Process";
import Why from "./components/Why";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <MotionConfig reducedMotion="user">
      <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-lime" aria-hidden />
      <a href="#main" className="fixed left-4 top-4 z-[90] -translate-y-20 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-bg focus:translate-y-0">Skip to content</a>
      <Intro />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero /><Work /><Services /><About /><Stack /><Process /><Why /><Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

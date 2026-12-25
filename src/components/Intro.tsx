import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// ~1.4s start animation: wordmark + lime line draw in, then the curtain lifts to reveal the hero.
export const INTRO_MS = 850; // time the curtain stays before lifting (hero text starts right after)

export default function Intro() {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setShow(false); return; }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setShow(false), INTRO_MS);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, [reduce]);
  useEffect(() => { if (!show) document.body.style.overflow = ""; }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" aria-hidden exit={{ y: "-100%" }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg">
          <div className="overflow-hidden">
            <motion.p initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="display text-[clamp(3rem,12vw,7rem)]">
              YASH<span className="align-super text-[0.4em] text-lime">®</span>
            </motion.p>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}
            className="mt-1 text-xs uppercase tracking-[0.5em] text-mute">Digital</motion.p>
          <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 h-[2px] w-40 origin-left bg-lime" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

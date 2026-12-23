import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// ~1.4s start animation: wordmark + red line draw in, then the curtain lifts.
export default function Intro({ hold = 900 }: { hold?: number }) {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduce ? 0 : hold);
    return () => clearTimeout(t);
  }, [hold, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" aria-hidden initial={{ y: 0 }} exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
          <div className="relative">
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
              className="text-5xl font-bold tracking-[0.2em] text-white md:text-7xl">
              Red<span className="text-red-600">Line</span>.
            </motion.p>
            <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-3 left-0 h-[3px] w-full origin-left bg-red-600" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

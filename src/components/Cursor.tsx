import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

// Desktop-only cursor dot. Follows the mouse directly (no spring), so it never trails behind.
export default function Cursor() {
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: MouseEvent) => setBig(!!(e.target as HTMLElement).closest("a,button,input,select,textarea"));
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div aria-hidden style={{ x, y, willChange: "transform" }} className="pointer-events-none fixed left-0 top-0 z-[70]">
      <div className={`-ml-2 -mt-2 h-4 w-4 rounded-full bg-lime transition-transform duration-150 ${big ? "scale-[2.2]" : ""}`} />
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { why } from "../data/site";
import Reveal, { Label } from "./Reveal";
export default function Why() {
  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <Reveal><Label>(Why me)</Label><h2 className="display text-[clamp(2.5rem,7vw,6rem)]">Why Work<br />With Me<span className="text-lime">.</span></h2></Reveal>
        <ul className="mt-12">
          {why.map((w, i) => (
            <Reveal key={w} delay={i * 0.05}>
              <motion.li whileHover={{ color: "#C5F36B", x: 10 }} className="display flex items-baseline gap-5 border-b border-line py-4 text-[clamp(1.6rem,4.5vw,3.5rem)] text-ink/90">
                <span className="text-base text-mute">0{i + 1}</span>{w}
              </motion.li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

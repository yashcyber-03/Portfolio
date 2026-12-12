import { motion } from "framer-motion";
import { Globe, Coffee, User, Rocket, LayoutDashboard } from "lucide-react";
import { services } from "../data/site";
import Reveal, { Label } from "./Reveal";
const icons = { globe: Globe, coffee: Coffee, user: User, rocket: Rocket, dash: LayoutDashboard } as const;
export default function Services() {
  return (
    <section id="services" className="border-y border-line bg-card/40 py-24 md:py-32">
      <div className="wrap">
        <Reveal><Label>(Services)</Label><h2 className="display text-[clamp(2.5rem,7vw,6rem)]">What I Can Build<br />For You<span className="text-lime">.</span></h2></Reveal>
        <ul className="mt-14 border-t border-line">
          {services.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <li key={s.n} className="border-b border-line">
                <motion.div whileHover={{ x: 12 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className="group grid items-center gap-3 py-7 md:grid-cols-[80px_1fr_1.2fr_40px]">
                  <span className="display text-lime">{s.n}</span>
                  <h3 className="display text-2xl md:text-4xl">{s.title}</h3>
                  <p className="text-mute">{s.desc}</p>
                  <Icon className="text-mute transition-colors group-hover:text-lime" aria-hidden />
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

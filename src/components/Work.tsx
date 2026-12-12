import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";
import Reveal, { Label } from "./Reveal";
import ProjectImage from "./ProjectImage";
import ProjectModal from "./ProjectModal";

export type Project = (typeof projects)[number];
export default function Work() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="work" className="wrap py-24 md:py-32">
      <Reveal>
        <Label>(Work)</Label>
        <h2 className="display text-[clamp(2.5rem,7vw,6rem)]">Selected Work<span className="text-lime">.</span></h2>
        <p className="mt-4 max-w-md text-mute">A collection of digital experiences, experiments, and solutions I've built.</p>
      </Reveal>
      <div className="mt-16 space-y-20 md:space-y-28">
        {projects.map((p, i) => (
          <Reveal key={p.n}>
            <motion.article initial="rest" whileHover="hover" className="grid items-center gap-8 md:grid-cols-12">
              <div className={`overflow-hidden border border-line md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <motion.div variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="aspect-[16/10]">
                  <ProjectImage p={p} index={i} />
                </motion.div>
              </div>
              <div className="md:col-span-5">
                <p className="display text-lime text-xl">{p.n}</p>
                <h3 className="display mt-2 text-4xl md:text-5xl">{p.name}</h3>
                <p className="mt-2 text-xs uppercase tracking-widest text-mute">{p.category}</p>
                <p className="mt-4 text-mute">{p.desc}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mute">{t}</li>)}</ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.details
                    ? <a href={p.details} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime">View Project <ArrowUpRight size={16} /></a>
                    : <button onClick={() => setOpen(i)} className="inline-flex items-center gap-1 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime">View Project <ArrowUpRight size={16} /></button>}
                  <a href={p.live || "#contact"} {...(p.live ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-1 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-bg">Live Demo <ArrowUpRight size={16} /></a>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open !== null && <ProjectModal p={projects[open]} index={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

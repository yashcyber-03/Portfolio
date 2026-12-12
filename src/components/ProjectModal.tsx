import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import type { Project } from "./Work";
import ProjectImage from "./ProjectImage";

export default function ProjectModal({ p, index, onClose }: { p: Project; index: number; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-0 md:items-center md:p-8" role="dialog" aria-modal="true" aria-label={p.name}>
      <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()} className="max-h-[92svh] w-full max-w-3xl overflow-y-auto border border-line bg-bg">
        <div className="relative aspect-[16/10] border-b border-line">
          <ProjectImage p={p} index={index} />
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-bg p-2 hover:text-lime"><X size={18} /></button>
        </div>
        <div className="p-6 md:p-8">
          <p className="display text-xl text-lime">{p.n}</p>
          <h3 className="display mt-1 text-4xl md:text-5xl">{p.name}</h3>
          <p className="mt-2 text-xs uppercase tracking-widest text-mute">{p.category}</p>
          <p className="mt-5 text-mute">{p.desc}</p>
          <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mute">{t}</li>)}</ul>
          <div className="mt-7 flex flex-wrap gap-3">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-bg">Live Demo <ArrowUpRight size={16} /></a>}
            <a href="#contact" onClick={onClose} className="inline-flex items-center gap-1 rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-lime hover:text-lime">Ask about this project <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

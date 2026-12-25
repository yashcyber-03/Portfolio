import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { site } from "../data/site";
import { INTRO_MS } from "./Intro";
const D = INTRO_MS / 1000 - 0.1; // hero reveal starts as the intro curtain lifts
const lines = [["I BUILD ", "DIGITAL"], ["EXPERIENCES THAT"], ["MAKE AN ", "IMPACT."]];
const ticker = ["Business Websites", "Cafe Websites", "Portfolios", "Landing Pages", "Admin Dashboards"];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-64px)] flex-col justify-between overflow-hidden">
      <div className="wrap flex flex-1 flex-col justify-center py-16">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.1 }} className="mb-8 text-xs uppercase tracking-[0.25em] text-mute">
          Independent Web Developer · India
        </motion.p>
        <h1 className="display text-[clamp(2.9rem,10.5vw,9rem)]">
          {lines.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: D + 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>
                {l[0]}{l[1] && <span className="text-lime">{l[1]}</span>}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-10 grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="max-w-xl text-lg text-mute">I design and develop modern websites that help businesses establish their online presence, connect with customers, and grow.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} href="#work" className="rounded-full bg-lime px-6 py-3 text-sm font-semibold text-bg">Explore My Work</motion.a>
              <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} href="#contact" className="rounded-full border border-line px-6 py-3 text-sm font-semibold hover:border-lime hover:text-lime">Let's Work Together</motion.a>
            </div>
          </div>
          <div className="md:text-right">
            <p className="display text-2xl">{site.name}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-mute">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" /></span>
              Available for freelance projects.
            </p>
          </div>
        </div>
        <a href="#work" aria-label="Scroll to work" className="mt-10 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-widest text-mute hover:text-lime">
          Scroll <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ArrowDown size={14} /></motion.span>
        </a>
      </div>
      <div className="overflow-hidden border-y border-line py-4" aria-hidden>
        <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 28, ease: "linear" }}>
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="display text-2xl text-line">{t} <span className="text-lime">✦</span></span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

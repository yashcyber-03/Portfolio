import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "../data/site";
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="display text-xl tracking-wide">{site.brand}</a>
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((l) => (<li key={l.href}><a href={l.href} className="text-sm text-mute transition-colors hover:text-lime">{l.label}</a></li>))}
          <li><motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} href="#contact" className="inline-block rounded-full bg-lime px-5 py-2 text-sm font-semibold text-bg">Let's Talk ↗</motion.a></li>
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-line bg-bg md:hidden">
            <ul className="wrap flex flex-col gap-1 py-4">
              {[...nav, { label: "Let's Talk ↗", href: "#contact" }].map((l) => (
                <li key={l.label}><a onClick={() => setOpen(false)} href={l.href} className="display block py-2 text-3xl">{l.label}</a></li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

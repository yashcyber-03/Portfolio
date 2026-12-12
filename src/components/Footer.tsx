import { ArrowUp } from "lucide-react";
import { nav, site } from "../data/site";
export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-3xl">{site.brand}</p>
          <p className="mt-2 text-mute">Designed with purpose. Built with passion.</p>
          <a href={`mailto:${site.email}`} className="mt-3 inline-block text-sm hover:text-lime">{site.email}</a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
          {nav.map((l) => <li key={l.href}><a href={l.href} className="hover:text-lime">{l.label}</a></li>)}
          <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-lime">Instagram</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-lime">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-lime">GitHub</a></li>
        </ul>
      </div>
      <div className="wrap mt-10 flex items-center justify-between text-xs text-mute">
        <p>© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
        <a href="#home" aria-label="Back to top" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"><ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}

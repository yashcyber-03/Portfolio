import Reveal, { Label } from "./Reveal";
import { site } from "../data/site";
export default function About() {
  const facts = [["Education", "Computer Science Engineering"], ["Location", "India"], ["Interests", "Web Development, UI/UX, Technology, Creative Projects"]];
  return (
    <section id="about" className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
      <Reveal className="md:col-span-5">
        <div className="overflow-hidden border border-line bg-card">
          <img src="/portrait.webp" alt="Portrait of Yash Supare" width={880} height={1100} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
        </div>
      </Reveal>
      <Reveal delay={0.1} className="md:col-span-7">
        <Label>(About)</Label>
        <h2 className="display text-[clamp(2.5rem,6vw,5rem)]">A Little About Me<span className="text-lime">.</span></h2>
        <div className="mt-8 space-y-4 text-lg text-mute">
          <p>I'm Yash, a Computer Science engineering student and freelance web developer from India.</p>
          <p>I enjoy turning ideas into functional, visually engaging digital experiences. From business websites to interactive web applications, I focus on building solutions that look good, work smoothly, and solve real problems.</p>
          <p>I'm continuously learning, experimenting, and improving my development skills.</p>
        </div>
        <dl className="mt-10 border-t border-line">
          {facts.map(([k, v]) => (<div key={k} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-4 text-sm"><dt className="uppercase tracking-widest text-mute">{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <p className="mt-6 text-sm text-mute">{site.tagline}</p>
      </Reveal>
    </section>
  );
}

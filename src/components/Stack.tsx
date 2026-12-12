import { Code2, Database, Wrench } from "lucide-react";
import { stack } from "../data/site";
import Reveal, { Label } from "./Reveal";
const icons = [Code2, Database, Wrench];
export default function Stack() {
  return (
    <section className="border-y border-line py-24 md:py-32" aria-labelledby="stack-h">
      <div className="wrap">
        <Reveal><Label>(Toolkit)</Label><h2 id="stack-h" className="display text-[clamp(2.5rem,7vw,6rem)]">My Tech Stack<span className="text-lime">.</span></h2></Reveal>
        <div className="mt-14 grid gap-px bg-line md:grid-cols-3">
          {stack.map((g, i) => { const Icon = icons[i]; return (
            <Reveal key={g.group} delay={i * 0.08} className="bg-bg p-8">
              <Icon className="text-lime" aria-hidden /><h3 className="display mt-4 text-2xl">{g.group}</h3>
              <ul className="mt-5 space-y-2 text-mute">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>); })}
        </div>
      </div>
    </section>
  );
}

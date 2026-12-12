import { process } from "../data/site";
import Reveal, { Label } from "./Reveal";
export default function Process() {
  return (
    <section className="wrap py-24 md:py-32">
      <Reveal><Label>(Process)</Label><h2 className="display text-[clamp(2.5rem,7vw,6rem)]">From Idea<br />to Reality<span className="text-lime">.</span></h2></Reveal>
      <ol className="mt-14 ml-2 border-l border-line md:ml-0 md:grid md:grid-cols-4 md:border-l-0 md:border-t">
        {process.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <li className="relative pb-10 pl-8 md:pb-0 md:pl-0 md:pr-6 md:pt-8">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-lime md:-top-[5px] md:left-0" aria-hidden />
              <p className="display text-lime">{s.n}</p><h3 className="display mt-2 text-3xl">{s.t}</h3><p className="mt-3 text-mute">{s.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

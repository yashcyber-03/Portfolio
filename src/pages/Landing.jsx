import { useState } from 'react';
import { Link } from 'react-router-dom';
// text, background, messy position: left %, top px, tilt
const notes = [
  ['Submit DBMS assignment', '#8b5cf6', 2, 30, -9], ['Revise linked lists', '#fbbf24', 42, 0, 7],
  ['Prepare project demo', '#34d399', 20, 135, 4], ['Call the team', '#f472b6', 45, 215, -8], ['Sleep on time', '#38bdf8', 4, 290, 8]
];
const steps = [['Add it', 'Write the task, pick a priority and a due date.'], ['Focus', 'Today’s list shows only what needs you now.'], ['Finish', 'Tick it off and watch your weekly chart grow.']];
export default function Landing() {
  const [done, setDone] = useState([]);
  const all = done.length === notes.length;
  const flip = i => setDone(done.includes(i) ? done.filter(x => x !== i) : [...done, i]);
  return <div className="page overflow-hidden">
    <div className="glow" aria-hidden="true" />
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
      <span className="text-2xl font-bold">Task<span className="text-accent">Flow</span></span>
      <Link className="rounded-full border border-line px-5 py-2 hover:border-accent" to="/login">Log in</Link>
    </header>
    <main className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-2 lg:py-20">
      <div>
        <h1 className="text-6xl font-bold leading-[0.95] tracking-tighter md:text-8xl">From chaos<br />to <span className="shine">flow.</span></h1>
        <p className="mt-6 max-w-md text-lg text-muted">Your deadlines are everywhere. Put them in one calm list and clear it, one tick at a time.</p>
        <Link className="btn mt-8 inline-block !rounded-full !px-8 !py-4 text-lg shadow-[0_0_40px_#8b5cf688]" to="/register">Start for free</Link>
      </div>
      <section aria-label="Try it">
        <p className="mb-3 text-muted" aria-live="polite">{all ? 'All clear. That is what flow feels like.' : `Click the notes to sort the mess (${done.length}/${notes.length})`}</p>
        <div className="relative h-[380px]">
          {notes.map(([text, color, x, y, tilt], i) => {
            const n = done.indexOf(i), tidy = n >= 0;
            return <button key={text} aria-pressed={tidy} onClick={() => flip(i)} className="note absolute rounded-2xl px-5 py-4 text-left font-bold text-zinc-900 shadow-2xl"
              style={{ background: color, left: tidy ? '0%' : x + '%', top: tidy ? n * 74 : y, width: tidy ? '100%' : '55%', transform: `rotate(${tidy ? 0 : tilt}deg)` }}>
              <span className="mr-3">{tidy ? '✓' : '○'}</span><span className={tidy ? 'line-through' : ''}>{text}</span>
            </button>;
          })}
        </div>
      </section>
    </main>
    <div className="-rotate-2 scale-105 bg-accent py-3 text-white" aria-hidden="true">
      <div className="marquee flex w-max whitespace-nowrap text-2xl font-bold">{[0, 1].map(k => <span key={k}>{'Plan it ✦ Do it ✦ Done ✦ '.repeat(5)}</span>)}</div>
    </div>
    <section className="mx-auto grid max-w-6xl gap-5 px-5 py-24 md:grid-cols-3">
      {steps.map(([title, text], i) => <div key={title} className="card transition hover:-translate-y-2 hover:border-accent">
        <p className="text-6xl font-bold text-accent">{i + 1}</p><h2 className="mt-4 text-2xl font-bold">{title}</h2><p className="mt-2 text-muted">{text}</p>
      </div>)}
    </section>
  </div>;
}

import { useEffect, useState } from 'react';
const FULL = 25 * 60;
export default function FocusTimer({ task, onClose }) {
  const [left, setLeft] = useState(FULL);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) setRunning(false);
    }, 250);
    return () => clearInterval(id);
  }, [running]);
  const time = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
    <div role="dialog" aria-label="Focus timer" className="card page w-full max-w-sm text-center">
      <p className="break-words text-muted">Focusing on: {task.title}</p>
      <p className="my-6 text-7xl font-bold tabular-nums">{time}</p>
      <progress className="mb-6 h-2 w-full accent-violet-500" value={FULL - left} max={FULL} />
      {!left && <p className="mb-4 font-bold">Time is up. Take a short break.</p>}
      <div className="flex justify-center gap-4">
        <button className="btn" onClick={() => { if (!left) setLeft(FULL); setRunning(!running); }}>{running ? 'Pause' : !left ? 'Start again' : 'Start'}</button>
        <button className="link" onClick={() => { setRunning(false); setLeft(FULL); }}>Reset</button>
        <button className="link" onClick={onClose}>Close</button>
      </div>
    </div>
  </div>;
}

import { useEffect, useState } from 'react';
export default function Splash() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 1300); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return <div className="splash fixed inset-0 z-[60] grid place-items-center bg-bg" aria-hidden="true">
    <div className="text-center">
      <svg viewBox="0 0 64 64" className="mx-auto size-20"><rect x="4" y="4" width="56" height="56" rx="16" fill="#8b5cf6" /><path className="tick" d="M19 33l9 9 17-19" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
      <p className="page mt-3 text-3xl font-bold">Task<span className="text-accent">Flow</span></p>
    </div>
  </div>;
}

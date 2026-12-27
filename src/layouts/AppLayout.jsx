import { useState } from 'react';
import { flushSync } from 'react-dom';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Reminder from '../components/Reminder';
import { useApp } from '../context/AppContext';
export const views = { all: 'All tasks', my: 'My tasks', today: "Today's tasks", upcoming: 'Upcoming tasks', completed: 'Completed tasks', overdue: 'Overdue tasks' };
export default function AppLayout() {
  const { logout } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'));
  const toggleTheme = e => {
    const root = document.documentElement;
    const flip = () => { const next = root.classList.toggle('light'); localStorage.setItem('theme', next ? 'light' : 'dark'); setLight(next); };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return flip();
    const box = e.currentTarget.getBoundingClientRect(), x = box.left + 24, y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => flushSync(flip)).ready.then(() => root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }));
  };
  const links = [['/', 'Dashboard'], ['/tasks/all', 'Tasks'], ['/profile', 'Profile']];
  return <div className="min-h-screen md:flex">
    <aside className="border-line bg-card p-4 md:min-h-screen md:w-56 md:border-r">
      <div className="flex justify-between text-xl font-bold"><span>Task<span className="text-accent">Flow</span></span><button className="link md:hidden" onClick={() => setOpen(!open)}>Menu</button></div>
      <nav className={`${open ? 'flex' : 'hidden'} mt-6 flex-col gap-1 md:flex`}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-3 py-2 ${isActive || (to.startsWith('/tasks') && pathname.startsWith('/tasks')) ? 'bg-accent text-white' : 'text-muted hover:bg-bg'}`}>{label}</NavLink>)}
        <hr className="mt-4 mb-2 border-line" />
        <button className="link flex items-center gap-2 text-left" onClick={toggleTheme}>
          <span key={String(light)} className="spin inline-block text-xl" aria-hidden="true">{light ? '☀' : '☾'}</span>{light ? 'Dark mode' : 'Light mode'}
        </button>
        <button className="link text-left" onClick={logout}>Log out</button>
      </nav>
    </aside>
    <main key={pathname} className="page min-w-0 flex-1 p-4 md:p-8"><Outlet /></main>
    <Reminder />
  </div>;
}

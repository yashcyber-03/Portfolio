import { useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { useTasks, day, overdue } from '../hooks/useTasks';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import { views } from '../layouts/AppLayout';
const match = { all: () => true, my: t => t.status !== 'Completed', today: t => t.dueDate === day(), upcoming: t => t.dueDate > day() && t.status !== 'Completed', completed: t => t.status === 'Completed', overdue };
export default function Tasks() {
  const { view } = useParams();
  const { tasks, loading, save, toggle, remove } = useTasks();
  const [q, setQ] = useState(''), [status, setStatus] = useState(''), [priority, setPriority] = useState('');
  const [asc, setAsc] = useState(true), [grid, setGrid] = useState(false), [editing, setEditing] = useState(null);
  const shown = tasks.filter(match[view] || match.all)
    .filter(t => `${t.title} ${t.description} ${t.category}`.toLowerCase().includes(q.toLowerCase()) && (!status || t.status === status) && (!priority || t.priority === priority))
    .sort((a, b) => (asc ? 1 : -1) * a.dueDate.localeCompare(b.dueDate));
  const select = (value, set, label, options) => <select aria-label={label} className="input !w-auto" value={value} onChange={e => set(e.target.value)}><option value="">{label}</option>{options.map(o => <option key={o}>{o}</option>)}</select>;
  return <div className="space-y-4">
    <div className="flex justify-between gap-3"><h1 className="text-2xl font-bold">{views[view]}</h1><button aria-label="New task" title="New task" onClick={() => setEditing({})} className="fixed right-6 bottom-6 z-30 grid size-14 place-items-center rounded-full bg-accent text-3xl text-white shadow-lg transition hover:scale-110">+</button></div>
    <nav aria-label="Task views" className="flex gap-1 overflow-x-auto border-b border-line">
      {Object.keys(views).map(k => <NavLink key={k} to={'/tasks/' + k} className={({ isActive }) => `whitespace-nowrap border-b-2 px-4 py-2 capitalize ${isActive ? 'border-accent text-text' : 'border-transparent text-muted'}`}>{k}</NavLink>)}
    </nav>
    <div className="flex flex-wrap gap-2">
      <input className="input !w-56" placeholder="Search tasks" value={q} onChange={e => setQ(e.target.value)} />
      {select(status, setStatus, 'All statuses', ['Pending', 'In Progress', 'Completed'])}
      {select(priority, setPriority, 'All priorities', ['Low', 'Medium', 'High'])}
      <button className="input !w-auto" onClick={() => setAsc(!asc)}>{asc ? 'Earliest due first' : 'Latest due first'}</button>
      <button className="input !w-auto" onClick={() => setGrid(!grid)}>{grid ? 'List view' : 'Grid view'}</button>
    </div>
    {loading ? <p className="text-muted">Loading tasks…</p> : <TaskList tasks={shown} grid={grid} onEdit={setEditing} toggle={toggle} remove={remove} />}
    {editing && <TaskModal task={editing} onSave={save} onClose={() => setEditing(null)} />}
  </div>;
}

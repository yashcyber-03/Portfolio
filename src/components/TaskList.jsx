import { useState } from 'react';
import FocusTimer from './FocusTimer';
import { overdue } from '../hooks/useTasks';
const color = { High: 'text-red-400', Medium: 'text-amber-500', Low: 'text-emerald-500' };
export default function TaskList({ tasks, grid, onEdit, toggle, remove }) {
  const [focus, setFocus] = useState(null);
  if (!tasks.length) return <p className="card text-muted">No tasks here. Add one, or change your filters.</p>;
  return <><ul className={grid ? 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3' : 'space-y-3'}>{tasks.map(t =>
    <li key={t._id} className="card flex items-start gap-3 transition hover:border-accent">
      <input type="checkbox" aria-label="Completed" className="mt-1 size-4 accent-violet-500" checked={t.status === 'Completed'} onChange={() => toggle(t)} />
      <div className="min-w-0 flex-1">
        <p className={`font-medium break-words ${t.status === 'Completed' ? 'text-muted line-through' : ''}`}>{t.title}</p>
        {t.description && <p className="text-sm text-muted break-words">{t.description}</p>}
        <p className="mt-1 text-sm text-muted"><span className={color[t.priority]}>{t.priority}</span>, {t.category}, {t.status}, <span className={overdue(t) ? 'text-red-400' : ''}>due {t.dueDate}</span></p>
      </div>
      {t.status !== 'Completed' && <button className="link" onClick={() => setFocus(t)}>Focus</button>}
      <button className="link" onClick={() => onEdit(t)}>Edit</button><button className="link" onClick={() => remove(t)}>Delete</button>
    </li>)}</ul>
  {focus && <FocusTimer task={focus} onClose={() => setFocus(null)} />}</>;
}

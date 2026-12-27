import { useState } from 'react';
import { day } from '../hooks/useTasks';
export default function TaskModal({ task, onSave, onClose }) {
  const [f, setF] = useState({ title: '', description: '', category: 'General', priority: 'Medium', status: 'Pending', dueDate: day(), ...task });
  const [busy, setBusy] = useState(false);
  const bind = k => ({ className: 'input !rounded-xl', value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const submit = async e => { e.preventDefault(); setBusy(true); if (await onSave(f)) onClose(); else setBusy(false); };
  const choose = (k, label, options) => <fieldset>
    <legend className="mb-1 text-sm text-muted">{label}</legend>
    <div className="grid grid-cols-3 gap-2">{options.map(([value, color]) => <button type="button" key={value} aria-pressed={f[k] === value} onClick={() => setF({ ...f, [k]: value })}
      className="rounded-xl border border-line px-2 py-2 text-sm transition" style={f[k] === value ? { background: color, borderColor: color, color: '#18181b', fontWeight: 700 } : undefined}>{value}</button>)}</div>
  </fieldset>;
  const field = (label, input) => <label className="block text-sm text-muted">{label}<div className="mt-1 text-base text-text">{input}</div></label>;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onKeyDown={e => e.key === 'Escape' && onClose()}>
    <form onSubmit={submit} role="dialog" aria-label="Task" className="pop max-h-full w-full max-w-lg space-y-4 overflow-y-auto rounded-3xl border border-line bg-card p-6 shadow-2xl">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{f._id ? 'Edit task' : 'New task'}</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="grid size-9 place-items-center rounded-full border border-line text-xl hover:border-accent">×</button>
      </div>
      {field('Title', <input required maxLength={120} autoFocus placeholder="What needs to be done?" {...bind('title')} />)}
      {field('Description', <textarea rows={2} placeholder="Add details (optional)" {...bind('description')} />)}
      <div className="grid gap-4 sm:grid-cols-2">
        {field('Category', <input {...bind('category')} />)}
        {field('Due date', <input type="date" required {...bind('dueDate')} />)}
      </div>
      {choose('priority', 'Priority', [['Low', '#34d399'], ['Medium', '#fbbf24'], ['High', '#f472b6']])}
      {choose('status', 'Status', [['Pending', '#a1a1aa'], ['In Progress', '#38bdf8'], ['Completed', '#a78bfa']])}
      <button className="btn w-full !rounded-xl !py-3" disabled={busy}>{busy ? 'Saving…' : 'Save task'}</button>
    </form>
  </div>;
}

import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTasks, day, overdue } from '../hooks/useTasks';
import WeekChart from '../components/WeekChart';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
const tip = { background: '#191b20', border: 0, borderRadius: 12, color: '#fff' };
const Chart = ({ title, empty, hint, children }) => <section className="card"><h2 className="mb-3 font-bold">{title}</h2>{empty ? <p className="grid h-[220px] place-items-center text-center text-muted">{hint}</p> : <ResponsiveContainer width="100%" height={220}>{children}</ResponsiveContainer>}</section>;
export default function Dashboard() {
  const { user } = useApp();
  const { tasks, loading, save, toggle, remove } = useTasks();
  const [editing, setEditing] = useState(null);
  if (loading) return <p className="text-muted">Loading dashboard…</p>;
  const done = tasks.filter(t => t.status === 'Completed');
  const percent = tasks.length ? Math.round(done.length / tasks.length * 100) : 0;
  const doneToday = done.filter(t => day(new Date(t.completedAt)) === day()).length;
  const dueToday = tasks.filter(t => t.dueDate === day() && t.status !== 'Completed').length;
  const week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { name: d.toLocaleDateString('en', { weekday: 'short' }), tasks: done.filter(t => day(new Date(t.completedAt)) === day(d)).length }; });
  const priority = [['Low', '#34d399'], ['Medium', '#fbbf24'], ['High', '#f472b6']].map(([name, fill]) => ({ name, fill, value: tasks.filter(t => t.priority === name).length }));
  const hour = new Date().getHours();
  const stats = [['Total tasks', tasks.length, '#8b5cf6', '▦'], ['Completed', done.length, '#34d399', '✓'], ['Pending', tasks.filter(t => t.status === 'Pending').length, '#fbbf24', '◔'], ['Overdue', tasks.filter(overdue).length, '#f472b6', '!']];
  return <div className="space-y-5">
    <header className="card flex flex-wrap items-center justify-between gap-6 md:p-8">
      <div>
        <h1 className="text-3xl font-bold">Good {hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}, <span className="capitalize">{user.name.split(' ')[0]}</span></h1>
        <p className="mt-2 text-muted">{new Date().toLocaleDateString(undefined, { dateStyle: 'full' })}</p>
        <p className="text-muted">{tasks.length ? `${percent}% done overall. Today you completed ${doneToday} and have ${dueToday} still due.` : 'Your list is empty. Add your first task and start your flow.'}</p>
        <button className="btn mt-5" onClick={() => setEditing({})}>Add new task</button>
      </div>
      <img src="/desk.svg" alt="" className="mx-auto w-64 md:w-80" />
    </header>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([label, n, color]) => <div key={label} className="card border-l-4" style={{ borderLeftColor: color }}>
      <p className="text-muted">{label}</p><p className="text-3xl font-bold">{n}</p>
    </div>)}</div>
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="xl:col-span-2"><WeekChart data={week} /></div>
      <Chart title="Tasks by priority" empty={!tasks.length} hint="Add a task to see your priorities.">
        <PieChart><Pie data={priority} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={4} cornerRadius={6}>{priority.map(p => <Cell key={p.name} fill={p.fill} />)}</Pie><Legend /><Tooltip /></PieChart>
      </Chart>
    </div>
    <h2 className="text-xl font-bold">Recent tasks</h2>
    <TaskList tasks={tasks.slice(0, 5)} onEdit={setEditing} toggle={toggle} remove={remove} />
    {editing && <TaskModal task={editing} onSave={save} onClose={() => setEditing(null)} />}
  </div>;
}

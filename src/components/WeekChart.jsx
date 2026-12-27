import { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from 'recharts';
const views = ['Line', 'Area', 'Bar', 'Pie'];
const colors = ['#8b5cf6', '#f472b6', '#38bdf8', '#34d399', '#fbbf24', '#fb7185', '#a3e635'];
const tip = { background: '#fff', border: 0, borderRadius: 12, color: '#18181b' };
const read = () => { try { return localStorage.getItem('chart'); } catch { return null; } };
export default function WeekChart({ data }) {
  const [view, setView] = useState(views.includes(read()) ? read() : 'Area');
  const pick = v => { setView(v); try { localStorage.setItem('chart', v); } catch {} };
  const axes = [<XAxis key="x" dataKey="name" stroke="#9b9ca5" />, <YAxis key="y" allowDecimals={false} width={25} stroke="#9b9ca5" />, <Tooltip key="t" contentStyle={tip} />];
  const chart = {
    Line: <LineChart data={data}>{axes}<Line type="monotone" dataKey="tasks" stroke="#a78bfa" strokeWidth={3} dot={{ r: 5 }} /></LineChart>,
    Area: <AreaChart data={data}>{axes}<Area type="monotone" dataKey="tasks" stroke="#a78bfa" strokeWidth={3} fill="#8b5cf655" /></AreaChart>,
    Bar: <BarChart data={data}>{axes}<Bar dataKey="tasks" radius={8}>{data.map((d, i) => <Cell key={d.name} fill={colors[i]} />)}</Bar></BarChart>,
    Pie: <PieChart><Pie data={data.filter(d => d.tasks)} dataKey="tasks" outerRadius={80} label={d => d.tasks}>{data.filter(d => d.tasks).map(d => <Cell key={d.name} fill={colors[data.indexOf(d)]} />)}</Pie><Tooltip contentStyle={tip} /><Legend /></PieChart>
  }[view];
  return <section className="card">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-bold">Your last 7 days</h2>
      <div role="group" aria-label="Chart type" className="flex gap-1 rounded-full border border-line p-1">
        {views.map(v => <button key={v} aria-pressed={v === view} onClick={() => pick(v)} className={`rounded-full px-3 py-1 text-sm ${v === view ? 'bg-accent text-white' : 'text-muted'}`}>{v}</button>)}
      </div>
    </div>
    {data.some(d => d.tasks) ? <ResponsiveContainer width="100%" height={220}>{chart}</ResponsiveContainer> : <p className="grid h-[220px] place-items-center text-center text-muted">Complete a task to see your {view.toLowerCase()} chart.</p>}
  </section>;
}

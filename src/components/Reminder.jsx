import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTasks, day, overdue } from '../hooks/useTasks';
export default function Reminder() {
  const { tasks } = useTasks();
  const [closed, setClosed] = useState(() => sessionStorage.getItem('reminded') === '1');
  const due = tasks.filter(t => t.status !== 'Completed' && t.dueDate === day()).length;
  const late = tasks.filter(overdue).length;
  if (closed || !(due || late)) return null;
  const close = () => { sessionStorage.setItem('reminded', '1'); setClosed(true); };
  return <div role="alert" className="card page fixed bottom-24 left-4 right-4 z-40 border-accent shadow-xl sm:right-auto sm:w-80">
    <p className="font-bold">Reminder</p>
    <p className="text-muted">{due} due today, {late} overdue.</p>
    <div className="mt-3 flex gap-4">
      <Link className="btn" to={late ? '/tasks/overdue' : '/tasks/today'} onClick={close}>View tasks</Link>
      <button className="link" onClick={close}>Dismiss</button>
    </div>
  </div>;
}

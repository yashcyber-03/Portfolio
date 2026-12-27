import { useEffect, useState } from 'react';
import { collection, doc, addDoc, updateDoc, deleteDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, explain } from '../services/firebase';
import { useApp } from '../context/AppContext';
export const day = (d = new Date()) => d.toLocaleDateString('en-CA');
export const overdue = t => t.status !== 'Completed' && t.dueDate < day();
export function useTasks() {
  const { user, notify } = useApp();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const list = collection(db, 'users', user.uid, 'tasks');
  const ref = id => doc(list, id);
  useEffect(() => onSnapshot(query(list, orderBy('createdAt', 'desc')),
    s => { setTasks(s.docs.map(d => ({ ...d.data(), _id: d.id }))); setLoading(false); },
    e => { notify(explain(e)); setLoading(false); }), [user.uid]);
  const run = async (action, message) => {
    try { await action(); notify(message); return true; }
    catch (e) { notify(explain(e)); return false; }
  };
  const done = (status, old) => status === 'Completed' ? old || Date.now() : null;
  return {
    tasks, loading,
    save: ({ _id, ...t }) => run(() => {
      const data = { ...t, completedAt: done(t.status, t.completedAt) };
      return _id ? updateDoc(ref(_id), data) : addDoc(list, { ...data, createdAt: Date.now() });
    }, 'Task saved'),
    toggle: t => {
      const status = t.status === 'Completed' ? 'Pending' : 'Completed';
      return run(() => updateDoc(ref(t._id), { status, completedAt: done(status) }), 'Status updated');
    },
    remove: t => confirm(`Delete "${t.title}"?`) && run(() => deleteDoc(ref(t._id)), 'Task deleted')
  };
}

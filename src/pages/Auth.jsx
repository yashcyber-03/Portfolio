import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile, setPersistence, browserLocalPersistence, browserSessionPersistence } from 'firebase/auth';
import { auth, explain } from '../services/firebase';
import { useApp, toUser } from '../context/AppContext';
const titles = { login: 'Log in', register: 'Create account', forgot: 'Send reset link' };
export default function Auth({ mode }) {
  const { setUser, notify } = useApp(), navigate = useNavigate();
  const [f, setF] = useState({ remember: false }), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const field = (k, label, type) => <label className="block">{label}<input className="input" type={type} required minLength={type === 'password' && mode !== 'login' ? 8 : undefined} onChange={e => setF({ ...f, [k]: e.target.value })} /></label>;
  async function submit(e) {
    e.preventDefault(); setError('');
    if (mode === 'register' && f.password !== f.confirm) return setError('Passwords do not match.');
    setBusy(true);
    try {
      if (mode === 'forgot') {
        await sendPasswordResetEmail(auth, f.email);
        notify('Check your email for a reset link.'); navigate('/login');
      } else {
        await setPersistence(auth, mode === 'register' || f.remember ? browserLocalPersistence : browserSessionPersistence);
        if (mode === 'register') {
          const { user } = await createUserWithEmailAndPassword(auth, f.email, f.password);
          await updateProfile(user, { displayName: f.name.trim() });
          setUser(toUser(user));
        } else await signInWithEmailAndPassword(auth, f.email, f.password);
      }
    } catch (err) { setError(explain(err)); }
    setBusy(false);
  }
  return <main className="grid min-h-screen place-items-center p-4">
    <form onSubmit={submit} className="card page w-full max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">Task<span className="text-accent">Flow</span></h1>
      {mode === 'register' && field('name', 'Full name', 'text')}
      {field('email', 'Email address', 'email')}
      {mode !== 'forgot' && field('password', 'Password', 'password')}
      {mode === 'register' && field('confirm', 'Confirm password', 'password')}
      {mode === 'login' && <div className="flex justify-between"><label className="text-sm"><input type="checkbox" onChange={e => setF({ ...f, remember: e.target.checked })} /> Remember me</label><Link className="link" to="/forgot">Forgot password?</Link></div>}
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : titles[mode]}</button>
      <Link className="link block" to={mode === 'login' ? '/register' : '/login'}>{mode === 'login' ? 'Create an account' : 'Back to log in'}</Link>
    </form>
  </main>;
}

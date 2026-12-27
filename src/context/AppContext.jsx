import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
const Ctx = createContext();
export const useApp = () => useContext(Ctx);
export const toUser = u => u && { uid: u.uid, name: u.displayName || u.email.split('@')[0], email: u.email };
export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  useEffect(() => onAuthStateChanged(auth, u => { setUser(toUser(u)); setLoading(false); }), []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3500); return () => clearTimeout(t); }, [toast]);
  return <Ctx.Provider value={{ user, setUser, loading, logout: () => signOut(auth), notify: setToast }}>
    {children}
    {toast && <div role="status" className="card page fixed bottom-24 right-4 z-50 max-w-xs border-accent">{toast}</div>}
  </Ctx.Provider>;
}

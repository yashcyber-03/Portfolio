import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import { AppProvider, useApp } from './context/AppContext';
import AppLayout from './layouts/AppLayout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';
import Landing from './pages/Landing';
import Splash from './components/Splash';
if (localStorage.getItem('theme') === 'light') document.documentElement.classList.add('light');
function App() {
  const { user, loading } = useApp();
  if (loading) return <p className="p-8">Loading…</p>;
  return <Routes>
    {['login', 'register', 'forgot'].map(m => <Route key={m} path={'/' + m} element={user ? <Navigate to="/" /> : <Auth key={m} mode={m} />} />)}
    {!user && <Route path="/" element={<Landing />} />}
    <Route element={user ? <AppLayout /> : <Navigate to="/login" />}>
      {user && <Route path="/" element={<Dashboard />} />}
      <Route path="/tasks/:view" element={<Tasks />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><AppProvider><Splash /><App /></AppProvider></BrowserRouter>);

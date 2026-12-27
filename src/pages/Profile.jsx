import { useEffect, useState } from 'react';
import { updateProfile, verifyBeforeUpdateEmail, sendPasswordResetEmail } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, explain } from '../services/firebase';
import { useApp } from '../context/AppContext';
import AvatarMaker from '../components/AvatarMaker';
import { useTasks, overdue } from '../hooks/useTasks';
const colors = ['#8b5cf6', '#f472b6', '#38bdf8', '#34d399', '#fbbf24'];
// crop to the target size and compress, so the picture fits in a Firestore document
async function shrink(file, width, height) {
  const img = await createImageBitmap(file);
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const scale = Math.max(width / img.width, height / img.height);
  canvas.getContext('2d').drawImage(img, (width - img.width * scale) / 2, (height - img.height * scale) / 2, img.width * scale, img.height * scale);
  return canvas.toDataURL('image/jpeg', 0.8);
}
export default function Profile() {
  const { user, setUser, notify } = useApp();
  const { tasks } = useTasks();
  const [f, setF] = useState(user);
  const [color, setColor] = useState(() => localStorage.getItem('avatar') || colors[0]);
  const done = tasks.filter(t => t.status === 'Completed').length;
  const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  const since = new Date(auth.currentUser.metadata.creationTime).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const [pics, setPics] = useState({});
  const [edit, setEdit] = useState(false);
  const [maker, setMaker] = useState(false);
  const profile = doc(db, 'users', user.uid);
  useEffect(() => onSnapshot(profile, d => setPics(d.data() || {}), e => notify(explain(e))), [user.uid]);
  const savePic = data => setDoc(profile, data, { merge: true }).then(() => notify('Profile updated')).catch(e => notify(explain(e)));
  async function upload(e, key, width, height) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try { await savePic({ [key]: await shrink(file, width, height) }); }
    catch { notify('Could not read that image. Try a JPG or PNG.'); }
  }
  const picker = (key, label, width, height) => <span className="flex items-center gap-2">
    <label className="btn cursor-pointer !rounded-full text-sm">{label}<input type="file" accept="image/*" className="sr-only" onChange={e => upload(e, key, width, height)} /></label>
    {pics[key] && <button type="button" className="link" onClick={() => savePic({ [key]: '' })}>Remove</button>}
  </span>;
  async function submit(e) {
    e.preventDefault();
    try {
      await updateProfile(auth.currentUser, { displayName: f.name.trim() });
      setUser({ ...user, name: f.name.trim() });
      if (f.email !== user.email) {
        await verifyBeforeUpdateEmail(auth.currentUser, f.email);
        notify('Confirm the link sent to your new email.');
      } else notify('Profile saved');
    } catch (err) { notify(explain(err)); }
  }
  const password = () => sendPasswordResetEmail(auth, user.email).then(() => notify('Password link sent to your email.')).catch(err => notify(explain(err)));
  return <div className="mx-auto max-w-3xl space-y-4">
    {maker && <AvatarMaker onSave={photo => savePic({ photo })} onClose={() => setMaker(false)} />}
    <section className="card overflow-hidden !p-0 text-center">
      <div className="relative h-40 bg-cover bg-center transition-colors" style={{ backgroundColor: color, backgroundImage: pics.banner ? `url(${pics.banner})` : undefined }}>
        <button onClick={() => setEdit(!edit)} className="absolute top-3 right-3 rounded-full bg-black/60 px-4 py-2 text-sm font-medium text-white hover:bg-black/80">{edit ? 'Done' : '✎ Edit'}</button>
      </div>
      <div className="relative -mt-14 px-5 pb-6">
        <div className="mx-auto grid size-28 place-items-center overflow-hidden rounded-full border-4 border-card text-4xl font-bold uppercase text-zinc-900" style={{ background: color }}>{pics.photo ? <img src={pics.photo} alt="Your profile" className="size-full object-cover" /> : user.name.trim().slice(0, 1)}</div>
        <h1 className="mt-3 break-words text-3xl font-bold capitalize">{user.name}</h1>
        <p className="break-words text-muted">{user.email}</p>
        <p className="text-sm text-muted">Member since {since}</p>
        {edit && <div className="page">
          <div className="mt-4 flex flex-wrap justify-center gap-4"><button type="button" className="btn !rounded-full text-sm" onClick={() => setMaker(true)}>Create avatar</button>{picker('photo', 'Change photo', 256, 256)}{picker('banner', 'Change banner', 1000, 280)}</div>
          <div className="mt-4 flex justify-center gap-3">{colors.map(c => <button key={c} aria-label={`Use colour ${c}`} aria-pressed={c === color} onClick={() => { setColor(c); localStorage.setItem('avatar', c); }} className={`size-7 rounded-full transition hover:scale-125 ${c === color ? 'ring-2 ring-text ring-offset-2 ring-offset-card' : ''}`} style={{ background: c }} />)}</div>
        </div>}
      </div>
    </section>
    <div className="grid grid-cols-3 gap-3">{[['Tasks', tasks.length], ['Completed', `${percent}%`], ['Overdue', tasks.filter(overdue).length]].map(([label, n]) => <div key={label} className="card text-center"><p className="text-3xl font-bold">{n}</p><p className="text-sm text-muted">{label}</p></div>)}</div>
    <form onSubmit={submit} className="card space-y-4">
      <h2 className="text-xl font-bold">Account details</h2>
      <div className="grid gap-4 sm:grid-cols-2">{[['name', 'Full name', 'text'], ['email', 'Email address', 'email']].map(([k, label, type]) => <label key={k} className="block text-sm text-muted">{label}<input required type={type} className="input mt-1 !rounded-xl text-base text-text" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></label>)}</div>
      <div className="flex flex-wrap items-center gap-4"><button className="btn !rounded-xl">Save changes</button><button type="button" className="link" onClick={password}>Change password</button></div>
    </form>
  </div>;
}

import { useState } from 'react';
const parts = {
  Background: ['#c4b5fd', '#f9a8d4', '#7dd3fc', '#6ee7b7', '#fcd34d'],
  Skin: ['#ffdbac', '#f1c27d', '#e0ac69', '#c68642', '#8d5524'],
  Hair: ['Short', 'Spiky', 'Long', 'Curly', 'Bun', 'None'],
  'Hair colour': ['#1f1a17', '#5a3825', '#b5651d', '#e6b800', '#8b5cf6'],
  Eyes: ['Normal', 'Happy', 'Wink'],
  Mouth: ['Smile', 'Laugh', 'Calm'],
  Glasses: ['None', 'Round', 'Square'],
  Shirt: ['#8b5cf6', '#f43f5e', '#0ea5e9', '#10b981', '#27272a']
};
function draw(a) {
  const hc = a['Hair colour'];
  const back = { Long: `<path d="M52 92c0-80 96-80 96 0v70H52z" fill="${hc}"/>`, Bun: `<circle cx="100" cy="32" r="20" fill="${hc}"/>` }[a.Hair] || '';
  const fringe = `<path d="M58 90c-6-62 90-62 84 0-10-26-30-30-42-30s-32 8-42 30z" fill="${hc}"/>`;
  const front = { Short: fringe, Long: fringe, Bun: fringe,
    Spiky: `<path d="M56 90l-2-40 20 12 8-30 18 24 20-24 6 30 22-12-4 40c-14-30-74-30-88 0z" fill="${hc}"/>`,
    Curly: `<g fill="${hc}">${[[60,80],[66,60],[82,48],[100,44],[118,48],[134,60],[140,80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/>`).join('')}</g>` }[a.Hair] || '';
  const eye = x => `<circle cx="${x}" cy="96" r="5" fill="#222"/>`;
  const arc = x => `<path d="M${x - 7} 98q7-9 14 0" fill="none" stroke="#222" stroke-width="3.5" stroke-linecap="round"/>`;
  const eyes = { Normal: eye(82) + eye(118), Happy: arc(82) + arc(118), Wink: eye(82) + arc(118) }[a.Eyes];
  const mouth = { Smile: '<path d="M84 122q16 16 32 0" fill="none" stroke="#7a2e2e" stroke-width="4" stroke-linecap="round"/>', Laugh: '<path d="M82 118h36q-2 24-18 24t-18-24z" fill="#7a2e2e"/>', Calm: '<path d="M88 126h24" stroke="#7a2e2e" stroke-width="4" stroke-linecap="round"/>' }[a.Mouth];
  const lens = x => a.Glasses === 'Round' ? `<circle cx="${x}" cy="96" r="13"/>` : `<rect x="${x - 14}" y="85" width="28" height="22" rx="4"/>`;
  const glasses = a.Glasses === 'None' ? '' : `<g fill="none" stroke="#222" stroke-width="3">${lens(82)}${lens(118)}<path d="M95 94h10"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${a.Background}"/>${back}<path d="M36 200c4-60 124-60 128 0z" fill="${a.Shirt}"/><rect x="86" y="128" width="28" height="30" rx="12" fill="${a.Skin}"/><circle cx="58" cy="100" r="9" fill="${a.Skin}"/><circle cx="142" cy="100" r="9" fill="${a.Skin}"/><ellipse cx="100" cy="96" rx="43" ry="48" fill="${a.Skin}"/>${front}${eyes}${glasses}${mouth}</svg>`;
}
const url = a => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(draw(a));
export default function AvatarMaker({ onSave, onClose }) {
  const [a, setA] = useState(() => Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v[0]])));
  const random = () => setA(Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v[Math.floor(Math.random() * v.length)]])));
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
    <div role="dialog" aria-label="Avatar maker" className="pop max-h-full w-full max-w-md space-y-3 overflow-y-auto rounded-3xl border border-line bg-card p-6">
      <img src={url(a)} alt="Avatar preview" className="mx-auto size-40 rounded-full" />
      {Object.entries(parts).map(([name, options]) => <fieldset key={name}>
        <legend className="mb-1 text-sm text-muted">{name}</legend>
        <div className="flex flex-wrap gap-2">{options.map(o => <button key={o} aria-label={`${name} ${o}`} aria-pressed={a[name] === o} onClick={() => setA({ ...a, [name]: o })}
          className={`border-2 ${a[name] === o ? 'border-text' : 'border-line'} ${o.startsWith('#') ? 'size-8 rounded-full' : 'rounded-full px-3 py-1 text-sm'}`} style={o.startsWith('#') ? { background: o } : undefined}>{o.startsWith('#') ? '' : o}</button>)}</div>
      </fieldset>)}
      <div className="flex flex-wrap items-center gap-4 pt-2"><button className="btn !rounded-xl" onClick={() => { onSave(url(a)); onClose(); }}>Use avatar</button><button className="link" onClick={random}>Surprise me</button><button className="link" onClick={onClose}>Cancel</button></div>
    </div>
  </div>;
}

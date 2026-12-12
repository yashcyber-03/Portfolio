// Placeholder project preview. Swap for real screenshots later (see README).
export default function Mockup({ n, label }: { n: number; label: string }) {
  const v = n % 3;
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`${label} interface preview`}>
      <rect width="640" height="400" fill="#161616" />
      <rect width="640" height="34" fill="#1B1B1B" />
      {[0, 1, 2].map((i) => <circle key={i} cx={18 + i * 16} cy="17" r="4" fill="#303030" />)}
      <rect x="200" y="10" width="240" height="14" rx="7" fill="#262626" />
      {v === 0 && (<>
        <rect x="48" y="80" width="300" height="34" fill="#F5F3ED" /><rect x="48" y="124" width="220" height="34" fill="#C5F36B" />
        <rect x="48" y="184" width="260" height="8" fill="#303030" /><rect x="48" y="202" width="200" height="8" fill="#303030" />
        <rect x="48" y="236" width="100" height="30" rx="15" fill="#C5F36B" />
        <rect x="400" y="70" width="192" height="270" fill="#1B1B1B" stroke="#303030" /><rect x="412" y="82" width="168" height="120" fill="#262626" />
        <rect x="412" y="216" width="110" height="8" fill="#303030" /><rect x="412" y="234" width="80" height="8" fill="#303030" />
      </>)}
      {v === 1 && (<>
        <rect x="0" y="34" width="120" height="366" fill="#1B1B1B" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="16" y={60 + i * 34} width={i === 1 ? 88 : 70} height="10" fill={i === 1 ? "#C5F36B" : "#303030"} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={144 + i * 154} y="58" width="138" height="70" fill="#1B1B1B" stroke="#303030" />)}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={150 + i * 56} y={330 - (i * 37 % 120) - 40} width="34" height={(i * 37 % 120) + 40} fill={i === 5 ? "#C5F36B" : "#303030"} />)}
      </>)}
      {v === 2 && (<>
        <rect x="60" y="64" width="520" height="30" fill="#1B1B1B" stroke="#303030" />
        {[0, 1, 2, 3, 4, 5].map((i) => (<g key={i}><rect x="60" y={110 + i * 44} width="520" height="36" fill="#1B1B1B" stroke="#303030" /><rect x="76" y={124 + i * 44} width={90 + (i * 29) % 80} height="8" fill="#303030" /><rect x="500" y={122 + i * 44} width="64" height="12" rx="6" fill={i % 2 ? "#303030" : "#C5F36B"} /></g>))}
      </>)}
    </svg>
  );
}

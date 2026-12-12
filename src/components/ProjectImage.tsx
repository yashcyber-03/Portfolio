import Mockup from "./Mockup";
import type { Project } from "./Work";
export default function ProjectImage({ p, index }: { p: Project; index: number }) {
  if (!p.image) return <Mockup n={index} label={p.name} />;
  return <img src={p.image} alt={`${p.name} website screenshot`} width={1280} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
}

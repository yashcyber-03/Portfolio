import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Instagram, Linkedin, Github, Loader2 } from "lucide-react";
import { site, projectTypes, budgets } from "../data/site";
import { saveEnquiry } from "../lib/firebase";
import Reveal, { Label } from "./Reveal";

type Errors = Partial<Record<"name" | "email" | "projectType" | "budget" | "message", string>>;
const field = "w-full border-b border-line bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-mute focus:border-lime";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    const d = { name: String(f.get("name") ?? "").trim(), email: String(f.get("email") ?? "").trim(), projectType: String(f.get("projectType") ?? ""), budget: String(f.get("budget") ?? ""), message: String(f.get("message") ?? "").trim() };
    const er: Errors = {};
    if (d.name.length < 2) er.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = "Please enter a valid email.";
    if (!d.projectType) er.projectType = "Choose a project type.";
    if (!d.budget) er.budget = "Choose a budget range.";
    if (d.message.length < 10) er.message = "Tell me a little more (10+ characters).";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("loading");
    try { await saveEnquiry(d); setStatus("success"); (e.target as HTMLFormElement).reset(); }
    catch (err) {
      setMsg(err instanceof Error && err.message === "not-configured" ? "The form isn't connected yet. Please email me directly." : "Something went wrong. Please try again or email me directly.");
      setStatus("error");
    }
  }
  const Err = ({ k }: { k: keyof Errors }) => errors[k] ? <p role="alert" className="mt-1 text-xs text-red-400">{errors[k]}</p> : null;
  const links = [[Mail, "Email", `mailto:${site.email}`], [MessageCircle, "WhatsApp", site.whatsapp], [Instagram, "Instagram", site.instagram], [Linkedin, "LinkedIn", site.linkedin], [Github, "GitHub", site.github]] as const;

  return (
    <section id="contact" className="border-t border-line bg-card/40 py-24 md:py-32">
      <div className="wrap grid gap-16 lg:grid-cols-2">
        <Reveal>
          <Label>(Contact)</Label>
          <h2 className="display text-[clamp(2.8rem,8vw,7rem)]">Have an idea?<br /><span className="text-lime">Let's build it.</span></h2>
          <p className="mt-6 max-w-md text-mute">Have a project in mind or looking to build your online presence? I'd love to hear about it.</p>
          <ul className="mt-10 space-y-3">
            {links.map(([Icon, label, href]) => (
              <li key={label}><a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ink transition-colors hover:text-lime"><Icon size={18} aria-hidden />{label === "Email" ? site.email : label}</a></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="space-y-6" aria-live="polite">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div><label htmlFor="name" className="text-xs uppercase tracking-widest text-mute">Full Name</label><input id="name" name="name" autoComplete="name" className={field} /><Err k="name" /></div>
            <div><label htmlFor="email" className="text-xs uppercase tracking-widest text-mute">Email Address</label><input id="email" name="email" type="email" autoComplete="email" className={field} /><Err k="email" /></div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div><label htmlFor="projectType" className="text-xs uppercase tracking-widest text-mute">Project Type</label><select id="projectType" name="projectType" defaultValue="" className={field}><option value="" disabled>Select…</option>{projectTypes.map((o) => <option key={o} className="bg-bg">{o}</option>)}</select><Err k="projectType" /></div>
              <div><label htmlFor="budget" className="text-xs uppercase tracking-widest text-mute">Budget Range</label><select id="budget" name="budget" defaultValue="" className={field}><option value="" disabled>Select…</option>{budgets.map((o) => <option key={o} className="bg-bg">{o}</option>)}</select><Err k="budget" /></div>
            </div>
            <div><label htmlFor="message" className="text-xs uppercase tracking-widest text-mute">Message</label><textarea id="message" name="message" rows={4} className={field} /><Err k="message" /></div>
            <button type="submit" disabled={status === "loading"} className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60">
              {status === "loading" && <Loader2 size={16} className="animate-spin" />}{status === "loading" ? "Sending…" : "Send Message"}
            </button>
            {status === "success" && <p role="status" className="text-lime">Thanks! Your message has been sent. I'll get back to you soon.</p>}
            {status === "error" && <p role="alert" className="text-red-400">{msg}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Grid2X2, Network, BrainCircuit, UserCircle, ShieldCheck, Sparkles, BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const nav = [
  ['/dashboard', 'Ecosystem Dashboard', Grid2X2],
  ['/matching', 'Neural Matching', Network],
  ['/behavioral', 'Behavioral Core', BrainCircuit],
  ['/registry', 'Node Registry', UserCircle],
  ['/grants', 'Grant Workflows', ShieldCheck],
  ['/docs', 'App Guide', BookOpen],
] as const;

function NavItems({ onClick }: { onClick?: () => void }) {
  return <nav className="space-y-2">
    {nav.map(([to, label, Icon]) => <NavLink key={to} to={to} onClick={onClick} className={({ isActive }) => cn(
      'flex items-center gap-3 px-4 py-4 rounded-xl border transition-all',
      isActive ? 'border-emerald-400 bg-white/5 text-white shadow-[inset_-4px_0_0_#10b981]' : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
    )}><Icon size={18} /><span>{label}</span></NavLink>)}
  </nav>;
}

export default function Shell() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const aside = <aside className="w-72 border-r border-[#1e293b] bg-[#080808] min-h-screen p-5 flex flex-col">
    <button onClick={() => navigate('/')} className="flex items-center gap-3 mb-12 text-left">
      <span className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center"><span className="w-4 h-4 bg-white rounded-full" /></span>
      <b className="text-2xl">Nodex</b>
    </button>
    <p className="text-[10px] uppercase tracking-[.35em] text-slate-500 mb-4">Main Console</p>
    <NavItems onClick={() => setOpen(false)} />
    <div className="mt-10">
      <p className="text-[10px] uppercase tracking-[.35em] text-slate-500 mb-4">AI Agents</p>
      {[["Verification Agent", "bg-emerald-500"], ["Matching Agent", "bg-blue-500"], ["Engagement Agent", "bg-amber-500"]].map(([agent, color]) =>
        <div className="flex justify-between py-3 text-sm text-slate-300" key={agent}><span>{agent}</span><span className={cn('w-2 h-2 rounded-full mt-1.5', color)} /></div>)}
    </div>
    <div className="mt-auto border-t border-[#1e293b] pt-8">
      <p className="text-[10px] uppercase tracking-[.35em] text-slate-500 mb-4">Ecosystem Density</p>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[88%]" /></div>
      <div className="mt-4 text-2xl font-black">12.4k <span className="text-[10px] text-emerald-400 font-mono">Nodes Active</span></div>
    </div>
  </aside>;
  return <div className="min-h-screen bg-[#050505] text-slate-100 flex">
    <div className="hidden md:block sticky top-0 h-screen">{aside}</div>
    <button onClick={() => setOpen(true)} className="fixed left-4 top-4 z-40 md:hidden bg-[#0a0a0a] border border-[#1e293b] rounded-xl p-3"><Menu /></button>
    {open && <div className="fixed inset-0 z-50 bg-black/80 flex" onClick={() => setOpen(false)}><div onClick={(e) => e.stopPropagation()}>{aside}</div><button className="m-4 h-fit p-3 bg-white/10 rounded-xl" onClick={() => setOpen(false)}><X /></button></div>}
    <main className="flex-1 overflow-x-hidden"><Outlet /></main>
  </div>;
}

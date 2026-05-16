import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, ShieldCheck, Users, Zap } from 'lucide-react';

export default function Landing() {
  const features = [
    ['Neural Matching', 'Ranks mentors using domain fit, behavioral compatibility, historical success and capacity.', Zap],
    ['Persistent Graph', 'Stores startups, mentors, grants, programmes and relationships as reusable ecosystem objects.', Users],
    ['Grant Verification', 'Turns document and milestone checks into a staged workflow instead of a manual spreadsheet chase.', ShieldCheck],
    ['Ecosystem Health', 'Shows relationship health, engagement progress, risk and impact attribution in one command console.', BarChart3],
  ] as const;
  return <div className="overflow-hidden bg-[#050505] text-[#f8fafc]">
    <section className="relative px-6 pt-20 pb-28 max-w-[1400px] mx-auto min-h-screen flex flex-col justify-center">
      <div className="flex flex-col items-center text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block px-5 py-2 mb-10 text-[10px] font-bold uppercase tracking-[0.4em] bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
          National Infrastructure for AI Impact
        </motion.span>
        <motion.h1 initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} className="text-6xl md:text-[9rem] lg:text-[11rem] font-bold leading-[0.82] tracking-tighter mb-12 bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent italic">
          Connected <br /><span className="text-emerald-500 opacity-90">Linkages.</span>
        </motion.h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed mb-12 px-4">
          Nodex is an AI-enabled ecosystem operating layer. It automates verification, mentor matching, cohort coordination, grant workflows and engagement reuse for startup programmes.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 items-center">
          <Link to="/dashboard" className="group inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-200 transition-all">
            Initialize Node <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link to="/docs" className="px-10 py-5 text-slate-400 font-bold hover:text-white transition-colors uppercase tracking-[0.2em] text-xs">
            View App Guide
          </Link>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </section>
    <section className="px-8 py-28 bg-[#0a0a0a] border-y border-[#1e293b]">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16"><p className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.3em] mb-4">Core Components</p><h2 className="text-4xl md:text-5xl font-bold tracking-tight">Architectural <span className="italic font-medium text-slate-500">Pillars of Impact.</span></h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">{features.map(([title, desc, Icon], i) => <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="p-8 bg-white/5 border border-white/5 rounded-3xl hover:border-emerald-500/20 transition-all"><div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-emerald-500 mb-6"><Icon size={24} /></div><h3 className="text-xl font-bold mb-3">{title}</h3><p className="text-sm text-slate-500 leading-relaxed">{desc}</p></motion.div>)}</div>
      </div>
    </section>
  </div>;
}

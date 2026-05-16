import { useMemo, useState } from 'react';
import {
  Activity,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Copy,
  Database,
  Network,
  Search,
  Share2,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { getMentors, getRelationships, Profile } from '../lib/utils';

type RegistryNode = {
  id: string;
  displayName: string;
  role: string;
  mbti?: string;
  bio?: string;
  type: string;
  verificationScore?: number;
  industry?: string;
  stage?: string;
  expertise?: string;
  source?: string;
  sessions?: number;
  successRate?: number;
  capacity?: number;
  location?: string;
  healthScore?: number;
  status?: string;
  lastEngagement?: string;
};

export default function Registry({ profile }: { profile: Profile }) {
  const [q, setQ] = useState('');
  const [detail, setDetail] = useState<RegistryNode | null>(null);

  const mentors = getMentors();
  const relationships = getRelationships();

  const nodes = useMemo<RegistryNode[]>(() => {
    const founderNode: RegistryNode = {
      id: profile.uid,
      displayName: profile.displayName || 'Founder',
      role: profile.role,
      mbti: profile.mbti,
      bio: profile.bio,
      type: 'Founder Identity Node',
      verificationScore: profile.verificationScore,
    };

    const startupNode: RegistryNode = {
      id: 'startup-node',
      displayName: profile.startupName || 'Unnamed Startup',
      role: 'startup',
      mbti: profile.mbti,
      bio: profile.description,
      type: 'Startup Entity Node',
      industry: profile.industry,
      stage: profile.stage,
      verificationScore: profile.verificationScore,
    };

    const mentorNodes: RegistryNode[] = mentors.map((m) => ({
      ...m,
      role: 'mentor',
      type: 'Mentor Node',
    }));

    const relationshipNodes: RegistryNode[] = relationships.map((r) => {
      const mentor = mentors.find((m) => m.id === r.mentorId);

      return {
        id: r.id,
        displayName: `Relationship with ${mentor?.displayName || r.mentorId}`,
        role: r.status,
        type: 'Relationship Object',
        bio: r.notes.join(' '),
        healthScore: r.healthScore,
        status: r.status,
        lastEngagement: r.lastEngagement,
      };
    });

    return [founderNode, startupNode, ...mentorNodes, ...relationshipNodes].filter((n) =>
      `${n.displayName} ${n.role} ${n.mbti || ''} ${n.type} ${n.industry || ''}`
        .toLowerCase()
        .includes(q.toLowerCase())
    );
  }, [q, profile, mentors, relationships]);

  const copyNode = async (node: RegistryNode) => {
    await navigator.clipboard?.writeText(JSON.stringify(node, null, 2));
  };

  const nodeIcon = (type: string) => {
    if (type.includes('Startup')) return <Briefcase size={20} className="text-blue-400" />;
    if (type.includes('Mentor')) return <Users size={20} className="text-purple-400" />;
    if (type.includes('Relationship')) return <Network size={20} className="text-emerald-400" />;
    return <UserCircle size={20} className="text-white" />;
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-10">
      <header className="flex flex-col md:flex-row justify-between gap-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.3em] text-emerald-500 flex gap-2">
            <Network size={14} />
            Ecosystem Registry
          </p>

          <h1 className="text-5xl font-bold mt-3">
            Node <span className="text-slate-500 italic">Discovery</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-xl">
            Search the persistent graph of startup entities, founder identities, mentors,
            relationship objects and programme actors.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-4 text-slate-500" size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by startup, founder, mentor, MBTI..."
            className="w-full card rounded-2xl pl-12 pr-5 py-4 outline-none focus:border-emerald-500/50"
          />
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {nodes.map((n) => (
          <div
            key={n.id}
            className="card p-6 rounded-[2rem] hover:border-emerald-500/30 transition-all"
          >
            <div className="flex justify-between mb-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 grid place-items-center">
                {nodeIcon(n.type)}
              </div>
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
            </div>

            <p className="text-[9px] text-emerald-400 uppercase tracking-widest mb-2">
              {n.type}
            </p>

            <h3 className="font-bold text-lg truncate">{n.displayName}</h3>

            <div className="flex gap-2 mt-2 flex-wrap">
              <span className="text-[9px] uppercase bg-blue-500/10 text-blue-300 px-2 py-1 rounded">
                {n.role}
              </span>

              {n.mbti && (
                <span className="text-[9px] bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded">
                  {n.mbti}
                </span>
              )}

              {n.stage && (
                <span className="text-[9px] bg-purple-500/10 text-purple-300 px-2 py-1 rounded">
                  {n.stage}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 mt-4 line-clamp-2">
              {n.bio || n.industry || n.expertise || 'No metadata available.'}
            </p>

            <div className="mt-5 pt-4 border-t border-white/5 flex justify-between">
              <button
                onClick={() => copyNode(n)}
                className="text-xs text-slate-400 flex gap-2 hover:text-white"
              >
                <Share2 size={14} />
                Copy
              </button>

              <button
                onClick={() => setDetail(n)}
                className="text-xs text-emerald-400 flex gap-1"
              >
                Inspect
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {detail && (
        <div
          className="fixed inset-0 bg-black/70 grid place-items-center p-6 z-50"
          onClick={() => setDetail(null)}
        >
          <div
            className="card rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between gap-6 items-start mb-8">
              <div>
                <p className="text-[10px] text-emerald-400 uppercase tracking-[.3em]">
                  Node Inspection Dashboard
                </p>

                <h2 className="text-3xl font-bold mt-2">{detail.displayName}</h2>

                <p className="text-slate-500 text-sm mt-2">
                  {detail.type} · {detail.role}
                </p>
              </div>

              <button
                onClick={() => setDetail(null)}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <MetricCard
                icon={<BadgeCheck size={16} />}
                label="Verification"
                value={`${detail.verificationScore || detail.healthScore || 88}%`}
              />
              <MetricCard
                icon={<Activity size={16} />}
                label="Status"
                value={detail.status || detail.role || 'Active'}
              />
              <MetricCard
                icon={<Database size={16} />}
                label="Node Type"
                value={detail.type}
              />
              <MetricCard
                icon={<Users size={16} />}
                label="Behavior"
                value={detail.mbti || 'Unset'}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-sm font-bold mb-5">Core Profile</h3>

                <InfoRow label="Display Name" value={detail.displayName} />
                <InfoRow label="Role" value={detail.role} />
                <InfoRow label="MBTI" value={detail.mbti || 'Unset'} />
                <InfoRow label="Industry" value={detail.industry || 'N/A'} />
                <InfoRow label="Stage" value={detail.stage || 'N/A'} />
                <InfoRow label="Location" value={detail.location || 'N/A'} />
              </section>

              <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-sm font-bold mb-5">Operational Signals</h3>

                <InfoRow label="Expertise" value={detail.expertise || 'N/A'} />
                <InfoRow label="Source" value={detail.source || 'Local Registry'} />
                <InfoRow label="Sessions" value={String(detail.sessions || 0)} />
                <InfoRow label="Success Rate" value={detail.successRate ? `${detail.successRate}%` : 'N/A'} />
                <InfoRow label="Capacity" value={detail.capacity ? `${detail.capacity} slots` : 'N/A'} />
                <InfoRow
                  label="Last Engagement"
                  value={
                    detail.lastEngagement
                      ? new Date(detail.lastEngagement).toLocaleString()
                      : 'N/A'
                  }
                />
              </section>
            </div>

            <section className="mt-6 bg-black/30 border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-bold mb-3">Node Description</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {detail.bio || 'No description available for this ecosystem node.'}
              </p>
            </section>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={() => copyNode(detail)}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 font-bold text-sm flex justify-center gap-2"
              >
                <Copy size={16} />
                Copy Node Data
              </button>

              <button
                onClick={() => setDetail(null)}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-bold text-sm text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
      <div className="flex items-center gap-2 text-emerald-400 mb-3">
        {icon}
        <span className="text-[9px] uppercase tracking-widest text-slate-500">
          {label}
        </span>
      </div>
      <p className="font-bold text-white truncate">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-3 border-b border-white/5 last:border-b-0">
      <span className="text-[10px] uppercase tracking-widest text-slate-500">
        {label}
      </span>
      <span className="col-span-2 text-sm text-slate-300 break-words">
        {value}
      </span>
    </div>
  );
}

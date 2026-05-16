import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Edit3,
  HelpCircle,
  Info,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DashboardProps {
  profile: any;
}

type ReportRow = {
  label: string;
  value: string;
  status: "Strong" | "Watch" | "Improve";
  meaning?: string;
};

type UserLabel = "startup" | "mentor";

type EditableProfile = {
  founderName: string;
  startupName: string;
  startupDomain: string;
  startupStage: string;
  founderMbti: string;
  userLabels: UserLabel[];
};

type ActionLog = {
  title: string;
  status: "done" | "pending";
  detail: string;
};

type MbtiContext = {
  style: string;
  strength: string;
  risk: string;
  mentor: string;
};

type MentorProfile = {
  name: string;
  mbti: string;
  role: string;
  fit: number;
  focus: string;
  why: string;
};

const statusText: Record<ReportRow["status"], string> = {
  Strong: "Healthy / ready",
  Watch: "Needs monitoring",
  Improve: "Recommended action",
};

const mbtiMentorMap: Record<string, MentorProfile> = {
  ENFJ: {
    name: "Aisha Rahman",
    mbti: "INTJ",
    role: "Ecosystem Strategy Mentor",
    fit: 91,
    focus: "Strategic clarity + founder decision discipline",
    why: "This mentor balances an ENFJ founder's people-first leadership with sharper prioritization, evidence-based trade-offs and strategic discipline.",
  },
  ENTJ: {
    name: "Daniel Tan",
    mbti: "INTP",
    role: "Product Systems Mentor",
    fit: 93,
    focus: "Technical depth + risk challenge",
    why: "This mentor challenges an ENTJ founder's fast execution style with deeper technical reasoning, risk testing and systems-level feedback.",
  },
  INTJ: {
    name: "Maya Lim",
    mbti: "ENFP",
    role: "Market Access Mentor",
    fit: 90,
    focus: "Storytelling + ecosystem connection",
    why: "This mentor complements an INTJ founder's strategic thinking with user empathy, ecosystem networking and clearer market communication.",
  },
  INTP: {
    name: "Farid Hassan",
    mbti: "ENTJ",
    role: "Commercial Execution Mentor",
    fit: 88,
    focus: "Go-to-market speed + accountability",
    why: "This mentor helps an INTP founder turn analysis into commercial momentum, clearer milestones and investor-ready execution.",
  },
  ENFP: {
    name: "Grace Wong",
    mbti: "INTJ",
    role: "Operating Model Mentor",
    fit: 89,
    focus: "Focus + milestone discipline",
    why: "This mentor balances an ENFP founder's opportunity-driven energy with structure, focus and repeatable operating rhythm.",
  },
  ENTP: {
    name: "Harith Zain",
    mbti: "INFJ",
    role: "Stakeholder Design Mentor",
    fit: 87,
    focus: "Stakeholder trust + positioning",
    why: "This mentor helps an ENTP founder convert ideas into trust-building narratives, founder empathy and stronger ecosystem alignment.",
  },
  INFJ: {
    name: "Mei Chen",
    mbti: "ENTP",
    role: "Innovation Challenge Mentor",
    fit: 88,
    focus: "Experimentation + market pressure testing",
    why: "This mentor helps an INFJ founder test assumptions faster, pressure-test positioning and move from vision into validated action.",
  },
  ESTJ: {
    name: "Ravi Kumar",
    mbti: "INTP",
    role: "Innovation Systems Mentor",
    fit: 86,
    focus: "Systems thinking + adaptive design",
    why: "This mentor balances an ESTJ founder's operational strength with broader systems thinking and adaptive innovation design.",
  },
  ISFP: {
    name: "Sofia Lee",
    mbti: "ESTJ",
    role: "Execution Discipline Mentor",
    fit: 85,
    focus: "Structure + measurable follow-through",
    why: "This mentor helps an ISFP founder convert creative and collaborative strengths into clearer operating rhythm, measurable milestones and stronger follow-through.",
  },
  ISTJ: {
    name: "Nadia Ismail",
    mbti: "ENFP",
    role: "Growth Discovery Mentor",
    fit: 86,
    focus: "Opportunity discovery + ecosystem expansion",
    why: "This mentor helps an ISTJ founder expand beyond process reliability into opportunity discovery, partnerships and customer-facing momentum.",
  },
};

export default function Dashboard({ profile }: DashboardProps) {
  const [insight, setInsight] = useState<any>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showMbtiExplain, setShowMbtiExplain] = useState(false);
  const [showGrantFlow, setShowGrantFlow] = useState(false);
  const [showVerifyFlow, setShowVerifyFlow] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [grantLogs, setGrantLogs] = useState<ActionLog[]>([]);
  const [verifyLogs, setVerifyLogs] = useState<ActionLog[]>([]);
  const reportRef = useRef<HTMLDivElement | null>(null);

  const role = profile?.role || "startup";

  const [editable, setEditable] = useState<EditableProfile>({
    founderName: profile?.displayName || "Demo Founder",
    startupName: profile?.startupName || profile?.startup?.name || "Nodex Labs",
    startupDomain: profile?.industry || profile?.startup?.industry || "Fintech / AI Infrastructure",
    startupStage: profile?.stage || profile?.startup?.stage || "Scale-up",
    founderMbti: profile?.mbti || "ENFJ",
    userLabels:
      Array.isArray(profile?.userLabels) && profile.userLabels.length > 0
        ? profile.userLabels
        : profile?.role === "mentor"
        ? ["mentor"]
        : profile?.role === "both"
        ? ["startup", "mentor"]
        : ["startup"],
  });

  const founderName = editable.founderName;
  const startupName = editable.startupName;
  const startupDomain = editable.startupDomain;
  const startupStage = editable.startupStage;
  const founderMbti = editable.founderMbti.toUpperCase();
  const userLabels = editable.userLabels.length > 0 ? editable.userLabels : ["startup"];
  const labelText = userLabels
    .map((label) => (label === "startup" ? "Startup" : "Mentor"))
    .join(" + ");
  const nodeTypeText =
    userLabels.length === 2
      ? "Hybrid Startup + Mentor Node"
      : userLabels[0] === "mentor"
      ? "Mentor Entity Node"
      : "Startup Entity Node";
  const roleForDisplay =
    userLabels.length === 2 ? "startup + mentor" : userLabels[0];

  useEffect(() => {
    fetch("/api/ecosystem-insight")
      .then((res) => res.json())
      .then((data) => setInsight(data))
      .catch(() =>
        setInsight({
          trend: "Fintech acceleration",
          risk: "Scaling latency when engagement data is not reused",
          advice:
            "Convert mentor-startup interactions into reusable relationship intelligence so every cohort improves the next matching cycle.",
        })
      );
  }, []);

  const stats = [
    {
      label: "Verified Node Links",
      value: "2,481",
      trend: "+12.5%",
      detail: "Reusable verified links between founders, mentors, agencies and programmes.",
    },
    {
      label: "Active Mentors",
      value: "512",
      trend: "Fintech Leader",
      detail: "Available mentor pool with industry, MBTI and success-pattern metadata.",
    },
    {
      label: "Relationship Objects",
      value: "14.2k",
      trend: "Live Evolution",
      detail: "Stored meetings, feedback, milestones, risk signals and match outcomes.",
    },
    {
      label: "Grant Impact (RM)",
      value: "8.4M",
      trend: "AI Attributed",
      detail: "Capital impact supported through verified startup readiness workflows.",
    },
  ];

  const relationshipHealth = [
    { metric: "Communication", score: 94, detail: "Mentor-founder communication quality is high." },
    { metric: "Knowledge Transfer", score: 88, detail: "Mentor advice is being converted into useful actions." },
    { metric: "Milestone", score: 72, detail: "Milestone progress is acceptable but needs closer tracking." },
    { metric: "Grant Ready", score: 81, detail: "Grant documentation is mostly ready." },
    { metric: "Mentor Fit", score: 89, detail: "Mentor match confidence is strong." },
  ];

  const cohortTrend = [
    { month: "Jan", matches: 42, reused: 18, risk: 64 },
    { month: "Feb", matches: 58, reused: 27, risk: 58 },
    { month: "Mar", matches: 74, reused: 41, risk: 49 },
    { month: "Apr", matches: 88, reused: 57, risk: 38 },
    { month: "May", matches: 112, reused: 79, risk: 27 },
  ];

  const ecosystemDensity = [
    { name: "Mentors", value: 512, meaning: "Verified mentors available for matching" },
    { name: "Startups", value: 348, meaning: "Startup nodes in the ecosystem graph" },
    { name: "Relationships", value: 740, meaning: "Mentor-startup and programme relationships" },
    { name: "Programmes", value: 64, meaning: "Cohorts, grants and ecosystem initiatives" },
  ];

  const matchingVectors = [
    { subject: "Domain Fit", score: 92 },
    { subject: "MBTI", score: founderMbti === "ISFP" ? 84 : founderMbti === "ENTJ" ? 91 : 86 },
    { subject: "Execution", score: founderMbti === "ISFP" ? 78 : founderMbti === "ESTJ" ? 92 : 81 },
    { subject: "Market Access", score: founderMbti === "ENFP" ? 90 : 76 },
    { subject: "Grant Ready", score: 88 },
    { subject: "History", score: 90 },
  ];

  const mbtiPartner = useMemo(() => {
    const map: Record<string, string> = {
      ENTJ: "INTP / ENFP / ENFJ",
      ENFJ: "INTJ / INTP / ENFP",
      INTJ: "ENFP / ENTP / ENFJ",
      INTP: "ENTJ / ENFJ / ESTJ",
      ENFP: "INTJ / INFJ / ENTJ",
      ENTP: "INTJ / INFJ / ENTJ",
      INFJ: "ENFP / ENTP / ENTJ",
      ESTJ: "INTP / ISFP / ENFP",
      ISFP: "ESTJ / ENFJ / ESFJ",
      ISTJ: "ENFP / ESFP / ENTJ",
    };

    return map[founderMbti] || "Complementary strategic mentor";
  }, [founderMbti]);

  const mbtiContext = useMemo<MbtiContext>(() => {
    const context: Record<string, MbtiContext> = {
      ENFJ: {
        style: "People-driven strategic leader",
        strength: "Strong at rallying stakeholders, communicating vision and building trust.",
        risk: "May over-prioritize consensus and delay hard trade-off decisions.",
        mentor: "Best paired with analytical mentors who challenge assumptions with evidence.",
      },
      ENTJ: {
        style: "Command-driven execution leader",
        strength: "Strong at direction, speed, accountability and scaling decisions.",
        risk: "May move faster than the team or ecosystem partners can absorb.",
        mentor: "Best paired with reflective mentors who test risks and stakeholder impact.",
      },
      INTJ: {
        style: "Systems-oriented strategist",
        strength: "Strong at long-range planning, product architecture and strategic clarity.",
        risk: "May under-communicate reasoning to mentors, users and programme operators.",
        mentor: "Best paired with mentors who improve storytelling and market empathy.",
      },
      INTP: {
        style: "Analytical problem solver",
        strength: "Strong at technical reasoning, model building and deep diagnosis.",
        risk: "May stay too long in analysis before moving into customer-facing execution.",
        mentor: "Best paired with commercial mentors who turn thinking into traction.",
      },
      ENFP: {
        style: "Opportunity-driven connector",
        strength: "Strong at ideation, ecosystem networking and motivating partners.",
        risk: "May spread focus across too many opportunities.",
        mentor: "Best paired with structured mentors who turn energy into milestones.",
      },
      ENTP: {
        style: "Experimental challenger",
        strength: "Strong at reframing problems, testing ideas and spotting new angles.",
        risk: "May pivot too frequently before operational learning compounds.",
        mentor: "Best paired with mentors who create focus and stakeholder trust.",
      },
      INFJ: {
        style: "Purpose-driven strategist",
        strength: "Strong at mission clarity, stakeholder empathy and long-term ecosystem thinking.",
        risk: "May hesitate to expose early ideas to market pressure.",
        mentor: "Best paired with mentors who encourage faster experiments.",
      },
      ESTJ: {
        style: "Operational execution leader",
        strength: "Strong at structure, process, accountability and delivery tracking.",
        risk: "May prioritize process over experimentation when the market is uncertain.",
        mentor: "Best paired with mentors who broaden innovation options.",
      },
      ISFP: {
        style: "Practical creative collaborator",
        strength: "Shows adaptable decision-making, user sensitivity and collaborative potential.",
        risk: "Needs clearer operating rhythm and measurable follow-through signals.",
        mentor: "Best paired with mentors who complement gaps in execution and market access.",
      },
      ISTJ: {
        style: "Reliable operational planner",
        strength: "Strong at documentation, quality control and consistent execution.",
        risk: "May under-invest in bold market discovery or ecosystem storytelling.",
        mentor: "Best paired with mentors who expand opportunity exploration.",
      },
    };

    return (
      context[founderMbti] || {
        style: "Balanced founder profile",
        strength: "Shows adaptable decision-making and collaborative potential.",
        risk: "Needs clearer operating rhythm and measurable follow-through signals.",
        mentor: "Best paired with mentors who complement gaps in execution and market access.",
      }
    );
  }, [founderMbti]);

  const recommendedMentor = useMemo<MentorProfile>(() => {
    return (
      mbtiMentorMap[founderMbti] || {
        name: "Aisha Rahman",
        mbti: "ENFP",
        role: "Verified Ecosystem Mentor",
        fit: 89,
        focus: "General founder support",
        why: "This mentor is recommended because the founder profile needs balanced support across ecosystem access, execution and grant readiness.",
      }
    );
  }, [founderMbti]);

  const reportRows: ReportRow[] = [
    {
      label: "Venture",
      value: startupName,
      status: "Strong",
      meaning: "The startup profile has enough identity data to be treated as a usable ecosystem node.",
    },
    {
      label: "Domain",
      value: startupDomain,
      status: "Strong",
      meaning: "Domain is clear enough for mentor and grant matching.",
    },
    {
      label: "Stage",
      value: startupStage,
      status: "Strong",
      meaning: "Stage is usable for cohort segmentation and readiness scoring.",
    },
    {
      label: "User Label / Node Type",
      value: `${labelText} · ${nodeTypeText}`,
      status: "Strong",
      meaning:
        "This controls whether the user is treated as a startup, mentor, or hybrid actor in the ecosystem registry.",
    },
    {
      label: "Founder Behavioral Signature",
      value: founderMbti,
      status: "Strong",
      meaning: "MBTI context improves mentor matching by identifying likely strengths and blind spots.",
    },
    {
      label: "Verification Score",
      value: "98%",
      status: "Strong",
      meaning: "Most required startup and founder fields are complete.",
    },
    {
      label: "Primary Risk",
      value: insight?.risk || "Scaling latency when engagement data is not reused",
      status: "Watch",
      meaning:
        "Watch means this area is not failing yet, but it should be monitored because it can become a blocker if ignored.",
    },
    {
      label: "Avoidance Strategy",
      value:
        "Reuse relationship history, mentor feedback, cohort outcomes and milestone data in the next matching cycle.",
      status: "Improve",
      meaning: "This is the recommended action to reduce future coordination friction.",
    },
  ];

  const handleDownloadPdf = () => {
    const html = reportRef.current?.innerHTML || "";
    const win = window.open("", "_blank", "width=1200,height=900");

    if (!win) {
      alert("Please allow pop-ups to download or print the PDF report.");
      return;
    }

    win.document.write(`
      <html>
        <head>
          <title>Nodex Strategic Ecosystem Report</title>
          <style>
            @page { margin: 18mm; }
            * { box-sizing: border-box; }
            body {
              background: #ffffff;
              color: #0f172a;
              font-family: Arial, sans-serif;
              padding: 0;
              margin: 0;
            }
            .report-shell {
              width: 100%;
              max-width: 980px;
              margin: 0 auto;
            }
            .pdf-card {
              border: 1px solid #cbd5e1;
              border-radius: 18px;
              padding: 22px;
              margin-bottom: 18px;
              background: #ffffff !important;
              color: #0f172a !important;
              break-inside: avoid;
            }
            .report-title {
              font-size: 28px;
              font-weight: 800;
              color: #0f172a !important;
              margin: 0;
            }
            .report-muted {
              color: #475569 !important;
              line-height: 1.55;
            }
            .report-grid {
              display: grid;
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 12px;
            }
            .report-stat {
              border: 1px solid #dbe3ef;
              border-radius: 14px;
              padding: 14px;
              background: #f8fafc !important;
            }
            .report-stat-label {
              font-size: 10px;
              color: #64748b !important;
              text-transform: uppercase;
              letter-spacing: 0.08em;
            }
            .report-stat-value {
              font-size: 24px;
              font-weight: 800;
              margin-top: 8px;
              color: #0f172a !important;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              table-layout: fixed;
              font-size: 12px;
            }
            th, td {
              border: 1px solid #cbd5e1;
              padding: 12px;
              text-align: left;
              vertical-align: top;
              color: #0f172a !important;
              word-wrap: break-word;
            }
            th {
              background: #f1f5f9 !important;
              color: #334155 !important;
            }
            .status-pill {
              display: inline-block;
              padding: 5px 9px;
              border-radius: 999px;
              font-size: 11px;
              font-weight: 700;
              background: #ecfdf5 !important;
              color: #047857 !important;
            }
            .no-print-dark { color: #0f172a !important; }
          </style>
        </head>
        <body>
          ${html}
          <script>window.onload = function () { window.print(); };</script>
        </body>
      </html>
    `);

    win.document.close();
  };

  const runGrantWorkflow = () => {
    setShowGrantFlow(true);
    setGrantLogs([
      {
        title: "Grant draft created",
        status: "done",
        detail: `${startupName} has been placed into Draft grant workflow.`,
      },
      {
        title: "Verification dependency checked",
        status: "done",
        detail: "Founder profile, startup domain, MBTI context and stage data are available.",
      },
      {
        title: "Mentor validation required",
        status: "pending",
        detail: `Next action: collect validation from ${recommendedMentor.name} before approval/disbursement.`,
      },
    ]);
  };

  const runVerifyWorkflow = () => {
    setShowVerifyFlow(true);
    setVerifyLogs([
      {
        title: "Profile completeness scanned",
        status: "done",
        detail: "Founder name, startup name, industry, stage, MBTI and user label are available.",
      },
      {
        title: "Relationship object checked",
        status: "done",
        detail: `${nodeTypeText} can be linked with ${recommendedMentor.name}, programmes and grant workflows.`,
      },
      {
        title: "Evidence review pending",
        status: "pending",
        detail: "Next action: attach pitch deck, website, registration evidence or mentor credential evidence for full verification.",
      },
    ]);
  };

  const toggleUserLabel = (label: UserLabel) => {
    setEditable((prev) => {
      const exists = prev.userLabels.includes(label);
      const nextLabels = exists
        ? prev.userLabels.filter((item) => item !== label)
        : [...prev.userLabels, label];

      return {
        ...prev,
        userLabels: nextLabels.length > 0 ? nextLabels : [label],
      };
    });
  };

  return (
    <div className="p-8 max-w-[1500px] mx-auto space-y-8 min-h-full">
      {showGuide && (
        <Overlay onClose={() => setShowGuide(false)}>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-emerald-500">
              <BookOpen size={32} />
              <h2 className="text-3xl font-bold text-white">Nodex Operational Guide</h2>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Nodex reduces repeated manual coordination by storing relationships as reusable intelligence.
              Every mentor meeting, startup milestone, feedback note and matching outcome becomes a signal
              for the next cohort.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <GuideCard title="1. Verify" text="Validate startup and mentor nodes." />
              <GuideCard title="2. Match" text="Use domain, MBTI and success vectors." />
              <GuideCard title="3. Reuse" text="Convert outcomes into future matching data." />
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600"
            >
              Continue to Console
            </button>
          </div>
        </Overlay>
      )}

      {showGrantFlow && (
        <Overlay onClose={() => setShowGrantFlow(false)}>
          <WorkflowPanel
            title="Deploy New Grant"
            subtitle="Creates a demo grant workflow and checks readiness signals."
            logs={grantLogs}
            onClose={() => setShowGrantFlow(false)}
          />
        </Overlay>
      )}

      {showVerifyFlow && (
        <Overlay onClose={() => setShowVerifyFlow(false)}>
          <WorkflowPanel
            title="Verify Ecosystem Node"
            subtitle="Scans whether the startup can act as a verified ecosystem node."
            logs={verifyLogs}
            onClose={() => setShowVerifyFlow(false)}
          />
        </Overlay>
      )}

      {showProfileEditor && (
        <Overlay onClose={() => setShowProfileEditor(false)}>
          <div className="space-y-6">
            <div className="flex justify-between items-start gap-6">
              <div>
                <p className="text-[10px] text-emerald-400 uppercase tracking-[0.3em]">Interactive Profile Update</p>
                <h2 className="text-3xl font-bold text-white mt-2">Update Startup Context</h2>
                <p className="text-sm text-slate-500 mt-2">
                  Changes update this dashboard instantly, including MBTI context and the most recommended mentor.
                  Connect this form to Firestore later for permanent saving.
                </p>
              </div>
              <button onClick={() => setShowProfileEditor(false)} className="p-3 bg-white/5 rounded-xl hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormInput
                label="Founder name"
                value={editable.founderName}
                onChange={(value) => setEditable((prev) => ({ ...prev, founderName: value }))}
              />
              <FormInput
                label="Startup name"
                value={editable.startupName}
                onChange={(value) => setEditable((prev) => ({ ...prev, startupName: value }))}
              />
              <FormInput
                label="Industry / domain"
                value={editable.startupDomain}
                onChange={(value) => setEditable((prev) => ({ ...prev, startupDomain: value }))}
              />
              <FormInput
                label="Stage"
                value={editable.startupStage}
                onChange={(value) => setEditable((prev) => ({ ...prev, startupStage: value }))}
              />

              <div className="md:col-span-2 space-y-3">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest">User label / ecosystem role</span>
                <div className="grid sm:grid-cols-2 gap-3">
                  <RoleToggle
                    active={userLabels.includes("startup")}
                    title="Startup"
                    text="Founder/startup node for grants, cohorts and mentor matching."
                    onClick={() => toggleUserLabel("startup")}
                  />
                  <RoleToggle
                    active={userLabels.includes("mentor")}
                    title="Mentor"
                    text="Mentor node for advisory capacity, expertise and matching."
                    onClick={() => toggleUserLabel("mentor")}
                  />
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-xs text-emerald-300">
                  Current registry label: <span className="font-bold">{labelText}</span> · {nodeTypeText}
                </div>
              </div>

              <label className="space-y-2">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest">Founder MBTI</span>
                <select
                  value={editable.founderMbti}
                  onChange={(e) => setEditable((prev) => ({ ...prev, founderMbti: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500"
                >
                  {["ENFJ", "ENTJ", "INTJ", "INTP", "ENFP", "ENTP", "INFJ", "ESTJ", "ISFP", "ISTJ"].map((m) => (
                    <option key={m} value={m} className="bg-slate-950">
                      {m}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">Live registry + mentor preview</p>
              <div className="flex items-center justify-between gap-4 mt-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{recommendedMentor.name}</h3>
                  <p className="text-sm text-emerald-400">
                    {labelText} · {nodeTypeText}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Best mentor: {recommendedMentor.name} · {recommendedMentor.mbti}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-emerald-400">{recommendedMentor.fit}%</div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">Fit</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowProfileEditor(false)}
              className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 flex justify-center items-center gap-2"
            >
              <Save size={17} />
              Save Dashboard Update
            </button>
          </div>
        </Overlay>
      )}

      {showMbtiExplain && (
        <Overlay onClose={() => setShowMbtiExplain(false)}>
          <div className="space-y-6">
            <div className="flex justify-between items-start gap-6">
              <div>
                <p className="text-[10px] text-emerald-400 uppercase tracking-[0.3em]">
                  MBTI Context
                </p>
                <h2 className="text-3xl font-bold text-white mt-2">
                  {founderMbti}: {mbtiContext.style}
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  This panel is now moved into the top-right MBTI button to keep the dashboard layout cleaner.
                </p>
              </div>

              <button
                onClick={() => setShowMbtiExplain(false)}
                className="p-3 bg-white/5 rounded-xl hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <InfoPanel title="Founder Strength" text={mbtiContext.strength} />
              <InfoPanel title="Watch Area" text={mbtiContext.risk} />
              <InfoPanel title="Best Mentor Complement" text={mbtiContext.mentor} />
              <InfoPanel
                title={`Current Best Match: ${recommendedMentor.name}`}
                text={`${recommendedMentor.mbti} · ${recommendedMentor.role}. ${recommendedMentor.why}`}
              />
            </div>
          </div>
        </Overlay>
      )}

      {showReport && (
        <Overlay onClose={() => setShowReport(false)} wide>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between gap-5">
              <div>
                <p className="text-[10px] text-emerald-400 uppercase tracking-[0.3em]">Strategic Report</p>
                <h2 className="text-3xl font-bold text-white mt-2">Nodex Ecosystem Intelligence Report</h2>
                <p className="text-sm text-slate-500 mt-2">
                  Cleaner report layout with clearer status meanings and print/PDF styling.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleDownloadPdf}
                  className="px-5 py-3 rounded-xl bg-emerald-500 text-white font-bold flex items-center gap-2 hover:bg-emerald-600"
                >
                  <Download size={16} />
                  Download / Save PDF
                </button>

                <button
                  onClick={() => setShowReport(false)}
                  className="px-5 py-3 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>

            <div ref={reportRef} className="report-shell space-y-6">
              <div className="pdf-card bg-white/5 border border-white/10 rounded-3xl p-7">
                <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-400">Strategic Ecosystem Report</p>
                <h1 className="report-title text-3xl font-black text-white mt-3">NODEX INTELLIGENCE SUMMARY</h1>
                <p className="report-muted text-slate-400 mt-3 leading-relaxed">
                  Venture: {startupName} · Founder: {founderName} · Label: {labelText} · Node: {nodeTypeText} · Domain: {startupDomain} · Stage: {startupStage}
                </p>
              </div>

              <div className="report-grid grid md:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="report-stat pdf-card bg-white/5 border border-white/10 rounded-2xl p-5">
                    <p className="report-stat-label text-[10px] uppercase tracking-widest text-slate-500">{s.label}</p>
                    <p className="report-stat-value text-3xl font-bold text-white mt-2">{s.value}</p>
                    <p className="report-muted text-xs text-emerald-400 mt-2">{s.trend}</p>
                  </div>
                ))}
              </div>

              <div className="pdf-card bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 no-print-dark">Executive Diagnostic Table</h2>

                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-white/10">
                      <th className="py-3 w-[22%]">Area</th>
                      <th className="py-3 w-[35%]">Value</th>
                      <th className="py-3 w-[15%]">Status</th>
                      <th className="py-3 w-[28%]">Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportRows.map((r) => (
                      <tr key={r.label} className="border-b border-white/5">
                        <td className="py-4 text-slate-400">{r.label}</td>
                        <td className="py-4 text-white">{r.value}</td>
                        <td className="py-4">
                          <span className={statusClass(r.status)}>{r.status}</span>
                        </td>
                        <td className="py-4 text-slate-400">{r.meaning || statusText[r.status]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pdf-card bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-xl font-bold text-white mb-3 no-print-dark">Recommended Mentor Summary</h2>
                <p className="report-muted text-slate-400 leading-relaxed">
                  Most recommended mentor: {recommendedMentor.name} ({recommendedMentor.mbti}) · {recommendedMentor.role}.
                  Current label: {labelText}. Node type: {nodeTypeText}. Fit score: {recommendedMentor.fit}%. Reason: {recommendedMentor.why}
                </p>
              </div>

              <div className="pdf-card bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-xl font-bold text-white mb-3 no-print-dark">Risk Meaning</h2>
                <p className="report-muted text-slate-400 leading-relaxed">
                  “Watch” means the area is still manageable, but it should be monitored because it can become a blocker.
                  Here, scaling latency means the ecosystem becomes slower when every cohort starts from zero. Nodex avoids
                  this by storing relationship objects, reusing mentor-startup outcomes and converting engagement history
                  into future matching intelligence.
                </p>
              </div>
            </div>
          </div>
        </Overlay>
      )}

      <header className="flex flex-col xl:flex-row justify-between gap-6 xl:items-end">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-500 mb-2 flex items-center gap-4">
            {labelText} Control Console
            <button
              onClick={() => setShowGuide(true)}
              className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 font-mono normal-case tracking-normal flex items-center gap-1"
            >
              <BookOpen size={10} />
              Guide
            </button>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Nodex Operational Intelligence <br />
            <span className="text-slate-500 italic font-medium text-3xl md:text-4xl">
              Strategic Command for {startupName}
            </span>
          </h1>

          <p className="text-sm text-slate-500 mt-4">
            Founder: {founderName} · Label: {labelText} · MBTI: {founderMbti} · Domain: {startupDomain}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {userLabels.map((label) => (
              <span
                key={label}
                className="px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-widest"
              >
                {label}
              </span>
            ))}
            <span className="px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-[10px] font-bold uppercase tracking-widest">
              {nodeTypeText}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setShowMbtiExplain(true)}
            className="bg-[#0a0a0a] border border-[#1e293b] p-4 rounded-xl flex items-center gap-4 hover:border-emerald-500/40 transition min-w-[220px] text-left"
          >
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500">
              <BrainCircuit size={24} />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                MBTI Context <Info size={10} />
              </div>
              <div className="text-xl font-bold text-white">{founderMbti}</div>
              <div className="text-[10px] text-emerald-400 mt-0.5 truncate max-w-[130px]">{mbtiContext.style}</div>
            </div>
          </button>

          <div className="bg-[#0a0a0a] border border-[#1e293b] p-4 rounded-xl flex items-center gap-4 min-w-[220px]">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-emerald-500">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                Growth Projection <Info size={10} />
              </div>
              <div className="text-xl font-bold text-white">+RM 1.2M</div>
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#0a0a0a] border border-[#1e293b] p-6 rounded-2xl">
            <div className="flex justify-between gap-3">
              <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
              <div className="group relative">
                <Info size={13} className="text-slate-600 hover:text-emerald-400" />
                <div className="absolute right-0 bottom-full mb-2 w-56 p-3 rounded-xl bg-slate-900 border border-slate-700 text-[10px] text-slate-400 invisible group-hover:visible z-20">
                  {stat.detail}
                </div>
              </div>
            </div>
            <div className="text-4xl font-bold text-white mt-3">{stat.value}</div>
            <div className="text-[10px] font-mono mt-3 text-emerald-400">• {stat.trend}</div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-12 gap-8">
        <div className="col-span-12 xl:col-span-8 space-y-8">
          <div className="bg-[#0a0a0a] border border-[#1e293b] rounded-[2rem] p-8">
            <div className="flex justify-between mb-8 gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Relationship Intelligence Dashboard</h2>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">
                  Hover any chart point to view exact figures and business meaning
                </p>
              </div>

              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/20 uppercase tracking-widest h-fit">
                Live Feedback
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <ChartCard title="Cohort Learning Curve">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={cohortTrend} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="matches" name="New matches" stroke="#10b981" fill="#10b98122" />
                    <Area type="monotone" dataKey="reused" name="Reused signals" stroke="#3b82f6" fill="#3b82f622" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Scaling Risk Reduction">
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={cohortTrend} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip content={<ChartTooltip suffix=" risk score" />} />
                    <Line type="monotone" dataKey="risk" name="Risk" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Relationship Health Matrix">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={relationshipHealth} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="metric" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" />
                    <Tooltip content={<ChartTooltip suffix="%" />} />
                    <Bar dataKey="score" name="Health score" radius={[8, 8, 0, 0]} fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Matching Vector Radar">
                <ResponsiveContainer width="100%" height={260}>
                  <RadarChart data={matchingVectors}>
                    <PolarGrid stroke="#1e293b" />
                    <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={10} />
                    <PolarRadiusAxis stroke="#334155" />
                    <Radar dataKey="score" name="Match score" stroke="#10b981" fill="#10b98144" />
                    <Tooltip content={<ChartTooltip suffix="%" />} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1e293b] rounded-[2rem] p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Matching Focus: Top Confidence</p>
                <h2 className="text-2xl font-bold text-white mt-2">Most Recommended Mentor</h2>
              </div>

              <button
                onClick={() => setShowMbtiExplain(true)}
                className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <HelpCircle size={15} />
                Why MBTI Match?
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-center">
              <div className="bg-white/5 rounded-2xl p-6">
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Registry Context</p>
                <h3 className="text-xl font-bold text-white mt-2">{startupName}</h3>
                <p className="text-sm text-slate-500">{startupDomain}</p>
                <p className="text-[10px] text-emerald-400 mt-2 uppercase tracking-widest">{labelText}</p>
              </div>

              <div className="text-center">
                <div className="text-6xl font-black text-emerald-400">{recommendedMentor.fit}%</div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Neural Fit</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6">
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Most Recommended Mentor</p>
                <h3 className="text-xl font-bold text-white mt-2">{recommendedMentor.name}</h3>
                <p className="text-sm text-emerald-400">
                  {recommendedMentor.mbti} · {recommendedMentor.role}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-4">
                {[
                  `Domain fit: ${startupDomain} maps to ${recommendedMentor.name}'s ${recommendedMentor.focus.toLowerCase()}.`,
                  `Behavioral fit: ${founderMbti} founder profile is balanced by ${mbtiPartner} mentoring style.`,
                  "Historical signal: similar mentor-startup combinations produced stronger engagement outcomes.",
                ].map((t) => (
                  <div key={t} className="flex gap-3 text-sm text-slate-400">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    {t}
                  </div>
                ))}
              </div>

              <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-6">
                <div className="text-[10px] text-blue-400 uppercase tracking-widest mb-3 flex gap-2 items-center">
                  <BrainCircuit size={15} />
                  Reasoning Engine
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  “{recommendedMentor.why} This can strengthen grant-readiness
                  for {startupName}.”
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="col-span-12 xl:col-span-4 space-y-8">
          <div className="bg-[#0a0a0a] border border-[#1e293b] p-8 rounded-[2rem]">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-6">
              Ecosystem Density
            </h3>

            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={ecosystemDensity}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={92}
                  innerRadius={45}
                  paddingAngle={3}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {ecosystemDensity.map((_, index) => (
                    <Cell key={index} fill={["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b"][index]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-2 gap-2 mt-3">
              {ecosystemDensity.map((item) => (
                <div key={item.name} className="bg-white/5 border border-white/5 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500 uppercase">{item.name}</p>
                  <p className="text-lg font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/10 to-blue-900/10 border border-emerald-500/10 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={14} className="text-emerald-500" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">
                Neural Insight Agent
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">{insight?.trend || "Fintech acceleration"}</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {insight?.advice ||
                "Prioritize reusable relationship intelligence to reduce manual coordination across cohorts."}
            </p>

            <div className="flex items-start gap-2 text-[10px] font-bold text-amber-400 uppercase border-t border-white/5 pt-4">
              <AlertCircle size={13} className="shrink-0 mt-0.5" />
              Watch: {insight?.risk || "Scaling latency when engagement data is not reused"}
            </div>

            <button
              onClick={() => setShowReport(true)}
              className="mt-6 w-full py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-xl uppercase tracking-[0.2em] hover:bg-emerald-500/20"
            >
              Generate Dashboard Report
            </button>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1e293b] p-6 rounded-2xl">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Quick Actions</h3>

            <div className="space-y-3">
              <button
                onClick={runGrantWorkflow}
                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl hover:border-emerald-500/40 text-sm font-medium"
              >
                <span>
                  Deploy New Grant
                  <span className="block text-[10px] text-slate-500 font-normal mt-1">Run readiness workflow</span>
                </span>
                <Plus size={16} className="text-emerald-500" />
              </button>

              <button
                onClick={runVerifyWorkflow}
                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl hover:border-blue-500/40 text-sm font-medium"
              >
                <span>
                  Verify Ecosystem Node
                  <span className="block text-[10px] text-slate-500 font-normal mt-1">Scan profile completeness</span>
                </span>
                <ShieldCheck size={16} className="text-blue-500" />
              </button>

              <button
                onClick={() => setShowProfileEditor(true)}
                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl hover:border-purple-500/40 text-sm font-medium"
              >
                <span>
                  Update Startup Profile
                  <span className="block text-[10px] text-slate-500 font-normal mt-1">Edit industry, stage and MBTI</span>
                </span>
                <Edit3 size={16} className="text-purple-500" />
              </button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Overlay({
  children,
  onClose,
  wide,
}: {
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className={`bg-[#0a0a0a] border border-[#1e293b] p-8 rounded-[2rem] shadow-2xl max-h-[90vh] overflow-y-auto ${
          wide ? "max-w-6xl w-full" : "max-w-3xl w-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function GuideCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h3 className="font-bold text-white">{title}</h3>
      <p className="text-sm text-slate-400 mt-2">{text}</p>
    </div>
  );
}

function InfoPanel({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h3 className="font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-[#050505] border border-[#1e293b] rounded-2xl p-5">
      <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
        <BarChart3 size={16} className="text-emerald-400" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function ChartTooltip({ active, payload, label, suffix = "" }: any) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-950/95 px-4 py-3 shadow-xl max-w-[260px]">
      {label && <p className="text-xs font-bold text-white mb-2">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry: any, index: number) => (
          <div key={`${entry.name}-${index}`} className="flex justify-between gap-4 text-xs">
            <span className="text-slate-400">{entry.name || entry.dataKey}</span>
            <span className="font-bold text-white">
              {entry.value}
              {suffix}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
        This figure helps Nodex compare matching quality, reuse of historical signals and scaling risk.
      </p>
    </div>
  );
}

function WorkflowPanel({
  title,
  subtitle,
  logs,
  onClose,
}: {
  title: string;
  subtitle: string;
  logs: ActionLog[];
  onClose: () => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] text-emerald-400 uppercase tracking-[0.3em]">Runnable Demo Workflow</p>
        <h2 className="text-3xl font-bold text-white mt-2">{title}</h2>
        <p className="text-sm text-slate-500 mt-2">{subtitle}</p>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.title} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4">
            {log.status === "done" ? (
              <CheckCircle2 className="text-emerald-400 shrink-0 mt-1" size={20} />
            ) : (
              <ClipboardCheck className="text-amber-400 shrink-0 mt-1" size={20} />
            )}
            <div>
              <h3 className="font-bold text-white">{log.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{log.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <button onClick={onClose} className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600">
        Done
      </button>
    </div>
  );
}

function RoleToggle({
  active,
  title,
  text,
  onClick,
}: {
  active: boolean;
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-2xl border p-4 transition ${
        active
          ? "border-emerald-500/40 bg-emerald-500/10"
          : "border-white/10 bg-white/5 hover:border-white/20"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-white">{title}</h3>
        <div
          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            active ? "border-emerald-400 bg-emerald-400" : "border-slate-600"
          }`}
        >
          {active && <CheckCircle2 size={14} className="text-slate-950" />}
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{text}</p>
    </button>
  );
}

function FormInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="space-y-2">
      <span className="text-[10px] text-slate-500 uppercase tracking-widest">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500"
      />
    </label>
  );
}

function statusClass(status: ReportRow["status"]) {
  if (status === "Strong") return "status-pill text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-bold";
  if (status === "Watch") return "status-pill text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-bold";
  return "status-pill text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full text-xs font-bold";
}

import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  Atom,
  Brain,
  FlaskConical,
  Database,
  Dna,
  Network,
  Microscope,
  Boxes,
  Cpu,
  ShieldCheck,
  Search,
  Workflow,
  FileText,
  Beaker,
  Sparkles,
  GitBranch,
  Activity,
  Download,
  Layers,
  Binary,
  Gauge,
  Bot,
  Target,
  ScanSearch,
  LineChart as LineChartIcon,
  Rocket,
  FlaskRound,
  AlertTriangle,
  BookOpen,
  Puzzle,
  Zap,
  BarChart3,
  BadgeCheck,
  WandSparkles,
  MicroscopeIcon,
  Share2,
  CircleDot,
  Eye,
  Filter,
  SlidersHorizontal,
  ClipboardCheck,
  TestTubeDiagonal,
  Sigma,
  TrendingUp,
  ShieldAlert,
  Route,
  CloudCog,
  Table2,
  MessageSquareText,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  ComposedChart,
  Legend,
} from "recharts";
import "./index.css";

const modules = [
  {
    title: "Construct Design Engine",
    icon: Dna,
    category: "Molecular Biology",
    maturity: 94,
    text: "Design domain boundaries, tags, linkers, truncations, secretion signals, codon strategy, and assay-ready constructs.",
  },
  {
    title: "Complex Protein Panel Builder",
    icon: Boxes,
    category: "Protein Engineering",
    maturity: 91,
    text: "Prioritise multidomain, multisubunit, membrane-associated, orthologue, isoform, and variant panels for discovery projects.",
  },
  {
    title: "AI Protein Design Workspace",
    icon: Brain,
    category: "AI Design",
    maturity: 89,
    text: "Integrate AlphaFold-style structural interpretation, molecular visual review, homology logic, and AI-assisted design ranking.",
  },
  {
    title: "Expression Strategy Optimiser",
    icon: FlaskConical,
    category: "Wet Lab",
    maturity: 87,
    text: "Match construct architecture to bacterial, insect, mammalian, or cell-free expression and downstream purification constraints.",
  },
  {
    title: "Automation Workflow Mapper",
    icon: Workflow,
    category: "Automation",
    maturity: 90,
    text: "Convert construct and cloning decisions into high-throughput experimental workflows compatible with laboratory automation.",
  },
  {
    title: "Reusable Data Integrity Hub",
    icon: Database,
    category: "Data",
    maturity: 96,
    text: "Capture construct metadata, sequence provenance, expression outcomes, assay context, and project recommendations.",
  },
  {
    title: "Orthologue and Homologue Search",
    icon: ScanSearch,
    category: "Bioinformatics",
    maturity: 88,
    text: "Search across orthologues, homologues, isoforms, variants, and conserved domains to support rational protein engineering.",
  },
  {
    title: "Membrane Protein Risk Profiler",
    icon: Layers,
    category: "Protein Engineering",
    maturity: 83,
    text: "Flag transmembrane regions, disordered loops, glycosylation risks, expression burden, and solubilisation constraints.",
  },
  {
    title: "Antigen Design Prioritiser",
    icon: Target,
    category: "Discovery",
    maturity: 92,
    text: "Rank antigen candidates by epitope exposure, stability, expression feasibility, construct diversity, and assay usefulness.",
  },
  {
    title: "Laboratory Automation Translator",
    icon: Bot,
    category: "Automation",
    maturity: 86,
    text: "Translate selected designs into plate-ready workflows, clone IDs, QC gates, expression batches, and review checkpoints.",
  },
  {
    title: "AI Recommendation Report",
    icon: FileText,
    category: "Communication",
    maturity: 95,
    text: "Generate clear scientific recommendations for construct selection, risk mitigation, and next experimental steps.",
  },
  {
    title: "Technology Landscape Monitor",
    icon: Rocket,
    category: "Innovation",
    maturity: 82,
    text: "Track emerging protein design methods, reagent technologies, automation tools, and external collaboration options.",
  },
  {
    title: "Variant Effect Profiler",
    icon: Sigma,
    category: "Bioinformatics",
    maturity: 85,
    text: "Score mutations and isoform changes for likely effects on stability, antigenicity, binding surfaces, and expression feasibility.",
  },
  {
    title: "Developability Risk Engine",
    icon: ShieldAlert,
    category: "Developability",
    maturity: 90,
    text: "Estimate aggregation, hydrophobicity, disorder, liabilities, sequence complexity, and manufacturability risks.",
  },
  {
    title: "Purification Route Planner",
    icon: Route,
    category: "Wet Lab",
    maturity: 84,
    text: "Suggest capture and polishing logic using tag choice, solubility, oligomeric state, membrane association, and QC endpoints.",
  },
  {
    title: "Experimental Feedback Learner",
    icon: CloudCog,
    category: "AI Design",
    maturity: 88,
    text: "Use expression and QC results to update future construct ranking, reduce repeated failures, and improve design memory.",
  },
  {
    title: "Plate Map Generator",
    icon: Table2,
    category: "Automation",
    maturity: 81,
    text: "Organise construct panels into experimental batches, plates, controls, replicate structures, and automation-friendly metadata.",
  },
  {
    title: "Scientific Decision Narrator",
    icon: MessageSquareText,
    category: "Communication",
    maturity: 93,
    text: "Turn analytics into project-ready rationale, including why each construct should be built, paused, rescued, or deprioritised.",
  },
];

const constructData = [
  { name: "Solubility", score: 86 },
  { name: "Expression", score: 79 },
  { name: "Stability", score: 88 },
  { name: "Assay Fit", score: 93 },
  { name: "Purification", score: 81 },
  { name: "Automation", score: 91 },
  { name: "Developability", score: 84 },
  { name: "Data Reuse", score: 96 },
];

const panelData = [
  { class: "Single domain", constructs: 22 },
  { class: "Multidomain", constructs: 34 },
  { class: "Multisubunit", constructs: 21 },
  { class: "Membrane", constructs: 18 },
  { class: "Orthologues", constructs: 29 },
  { class: "Isoforms", constructs: 27 },
  { class: "Variants", constructs: 41 },
];

const workflowData = [
  { stage: "Design", confidence: 76 },
  { stage: "Search", confidence: 82 },
  { stage: "Clone", confidence: 78 },
  { stage: "Express", confidence: 73 },
  { stage: "Purify", confidence: 77 },
  { stage: "QC", confidence: 86 },
  { stage: "Assay", confidence: 89 },
  { stage: "Learn", confidence: 94 },
];

const expressionData = [
  { host: "E. coli", yield: 38, risk: 67, cost: 24 },
  { host: "Insect", yield: 71, risk: 38, cost: 56 },
  { host: "Mammalian", yield: 84, risk: 31, cost: 78 },
  { host: "Cell-free", yield: 55, risk: 49, cost: 65 },
  { host: "Yeast", yield: 61, risk: 45, cost: 42 },
];

const riskData = [
  { name: "Disorder", value: 20 },
  { name: "Hydrophobicity", value: 26 },
  { name: "Glycosylation", value: 14 },
  { name: "Aggregation", value: 22 },
  { name: "Expression burden", value: 11 },
  { name: "Assay mismatch", value: 7 },
];

const scatterData = [
  { x: 18, y: 88, z: 120, name: "C-A1" },
  { x: 43, y: 63, z: 170, name: "C-B2" },
  { x: 72, y: 48, z: 110, name: "C-C3" },
  { x: 31, y: 92, z: 210, name: "C-D4" },
  { x: 83, y: 58, z: 145, name: "C-E5" },
  { x: 54, y: 76, z: 190, name: "C-F6" },
  { x: 22, y: 69, z: 125, name: "C-G7" },
  { x: 61, y: 87, z: 230, name: "C-H8" },
];

const timelineData = [
  { week: "W1", design: 18, search: 9, clone: 4, expression: 0, qc: 0 },
  { week: "W2", design: 38, search: 24, clone: 13, expression: 4, qc: 1 },
  { week: "W3", design: 57, search: 43, clone: 28, expression: 12, qc: 5 },
  { week: "W4", design: 74, search: 59, clone: 45, expression: 24, qc: 12 },
  { week: "W5", design: 91, search: 76, clone: 63, expression: 39, qc: 23 },
  { week: "W6", design: 100, search: 88, clone: 79, expression: 55, qc: 36 },
  { week: "W7", design: 100, search: 95, clone: 91, expression: 72, qc: 52 },
  { week: "W8", design: 100, search: 100, clone: 100, expression: 86, qc: 71 },
];

const decisionData = [
  { label: "Build now", value: 47 },
  { label: "Rescue design", value: 26 },
  { label: "Need data", value: 18 },
  { label: "Pause", value: 9 },
];

const liabilityData = [
  { feature: "Low complexity", score: 28, threshold: 40 },
  { feature: "Hydrophobic patch", score: 62, threshold: 55 },
  { feature: "Disorder", score: 35, threshold: 50 },
  { feature: "Aggregation", score: 44, threshold: 45 },
  { feature: "TM burden", score: 71, threshold: 60 },
  { feature: "Tag interference", score: 22, threshold: 40 },
];

const constructExamples = [
  {
    name: "Membrane receptor ectodomain panel",
    type: "Membrane-associated, multidomain",
    score: 88,
    decision: "Build with mammalian expression",
    strategy: "Boundary trimming, secretion signal, Fc/His tag alternatives, glycosylation-aware mammalian expression.",
    risk: "Medium",
    value: "Antigen generation and binding assay support",
  },
  {
    name: "Multisubunit enzyme complex",
    type: "Multisubunit",
    score: 76,
    decision: "Build with staged co-expression",
    strategy: "Co-expression design, stoichiometry tracking, linker-free native assembly, orthologue rescue options.",
    risk: "High",
    value: "Mechanistic biochemistry and discovery screening",
  },
  {
    name: "Variant and isoform reagent set",
    type: "Panel design",
    score: 93,
    decision: "Build full panel",
    strategy: "Homologue search, isoform comparison, conserved-domain mapping, variant prioritisation.",
    risk: "Low",
    value: "Reagent diversity and selectivity profiling",
  },
  {
    name: "Disordered antigen rescue construct",
    type: "AI-rescued construct",
    score: 81,
    decision: "Rescue before build",
    strategy: "Remove unstable terminal segments, preserve exposed epitopes, add solubility tag, compare orthologue boundaries.",
    risk: "Medium",
    value: "Improved expression while retaining biological relevance",
  },
  {
    name: "Membrane-proximal binding domain",
    type: "High-risk antigen",
    score: 72,
    decision: "Build two rescue variants",
    strategy: "Compare ectodomain-only and scaffolded formats, reduce hydrophobic burden, preserve disease-relevant epitope.",
    risk: "High",
    value: "Difficult but potentially high-value reagent",
  },
  {
    name: "Orthologue-informed stabilised construct",
    type: "Evolution-guided design",
    score: 90,
    decision: "Build now",
    strategy: "Use conserved boundaries, stabilising orthologue features, and expression-friendly truncation design.",
    risk: "Low",
    value: "High-confidence reagent for rapid testing",
  },
];

const skillTags = [
  "Protein engineering",
  "Construct design",
  "Molecular cloning",
  "Recombinant expression",
  "Membrane proteins",
  "Multidomain proteins",
  "Multisubunit proteins",
  "Complex antigens",
  "Homologue search",
  "Orthologues",
  "Isoforms",
  "Variants",
  "AlphaFold-informed design",
  "Molecular visualisation",
  "Python",
  "Data visualisation",
  "Dashboard analytics",
  "Workflow automation",
  "Data integrity",
  "AI/ML-enabled design",
  "Laboratory automation",
  "High-throughput expression",
  "Scientific recommendations",
  "Developability",
  "Purification planning",
  "Decision intelligence",
];

const workflowSteps = [
  "Search internal and external sequence databases for orthologues, homologues, isoforms, variants, and conserved features.",
  "Define construct boundaries, tags, linkers, truncations, secretion signals, expression hosts, and assay context.",
  "Use structure-informed logic to flag disordered regions, exposed epitopes, membrane-proximal regions, unstable designs, and liabilities.",
  "Generate a construct panel ranked by feasibility, reagent value, expression risk, assay fit, developability, and automation readiness.",
  "Translate selected constructs into plate-ready cloning, expression, purification, QC, and data-capture workflows.",
  "Use experimental outcomes to update the reusable construct-design knowledge base and improve the next design cycle.",
];

const colors = ["#22d3ee", "#a78bfa", "#34d399", "#f59e0b", "#fb7185", "#60a5fa"];

function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className={`glass soft-glow rounded-3xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function FloatingProteinScene() {
  return (
    <div className="relative mx-auto h-96 w-full max-w-md overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/40">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
        className="absolute inset-8 rounded-full border border-cyan-300/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        className="absolute inset-16 rounded-full border border-purple-300/20"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        className="absolute inset-28 rounded-full border border-emerald-300/20"
      />

      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="protein-node absolute rounded-full"
          style={{
            width: `${14 + (i % 6) * 5}px`,
            height: `${14 + (i % 6) * 5}px`,
            left: `${7 + ((i * 19) % 82)}%`,
            top: `${8 + ((i * 31) % 78)}%`,
            background:
              i % 4 === 0
                ? "radial-gradient(circle, #22d3ee, rgba(8,47,73,0.1))"
                : i % 4 === 1
                ? "radial-gradient(circle, #a78bfa, rgba(59,7,100,0.1))"
                : i % 4 === 2
                ? "radial-gradient(circle, #34d399, rgba(6,78,59,0.1))"
                : "radial-gradient(circle, #fb7185, rgba(127,29,29,0.1))",
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, i % 2 === 0 ? 13 : -13, 0],
            scale: [1, 1.25, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + (i % 7),
            delay: i * 0.07,
          }}
        />
      ))}

      <motion.div
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/30 bg-cyan-300/5"
      />

      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">
          Animated molecular decision map
        </p>
        <p className="mt-1 text-sm text-slate-300">
          Constructs move through stability, expression, assay fit,
          developability, and automation readiness.
        </p>
      </div>
    </div>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(modules.map((m) => m.category)))];

  const filteredModules = useMemo(() => {
    return modules.filter((m) => {
      const matchQuery = `${m.title} ${m.text} ${m.category}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchCategory = activeCategory === "All" || m.category === activeCategory;
      return matchQuery && matchCategory;
    });
  }, [query, activeCategory]);

  const averageMaturity = Math.round(
    modules.reduce((sum, item) => sum + item.maturity, 0) / modules.length
  );

  const generateReport = () => {
    const report = `
aAidea Protein Engineering Studio Advanced Results Report

Purpose:
This prototype demonstrates a company-neutral, AI-enabled construct design and protein engineering workflow for complex reagent generation.

Advanced modules:
- Construct Design Engine
- Complex Protein Panel Builder
- AI Protein Design Workspace
- Expression Strategy Optimiser
- Automation Workflow Mapper
- Reusable Data Integrity Hub
- Orthologue and Homologue Search
- Membrane Protein Risk Profiler
- Antigen Design Prioritiser
- Laboratory Automation Translator
- Variant Effect Profiler
- Developability Risk Engine
- Purification Route Planner
- Experimental Feedback Learner
- Plate Map Generator
- Scientific Decision Narrator

Result summary:
- Total constructs represented: 184
- Protein classes represented: single-domain, multidomain, multisubunit, membrane-associated, orthologue, isoform, and variant panels
- Average module maturity: ${averageMaturity}%
- Recommended next action: prioritise build-now and rescue-design constructs, then feed experimental results into the reusable knowledge base.

Decision interpretation:
This app demonstrates the ability to connect molecular biology, protein engineering, bioinformatics, computational protein design, data analysis, automation logic, and scientific recommendation-making into a unified decision-support workflow.
`;
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const element = document.createElement("a");
    element.href = url;
    element.download = "aaidea-protein-engineering-advanced-results-report.txt";
    element.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen px-5 py-8 md:px-10">
      <section className="mx-auto max-w-7xl">
        <nav className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
              className="rounded-2xl bg-cyan-400/15 p-3"
            >
              <Atom className="h-8 w-8 text-cyan-300" />
            </motion.div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                aAidea
              </p>
              <h1 className="text-2xl font-bold text-white md:text-3xl">
                Protein Engineering Studio
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://a-aidea.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cyan-300/30 px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-300/10"
            >
              a-aidea.com
            </a>
            <button
              onClick={generateReport}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
            >
              <Download className="h-4 w-4" />
              Export results
            </button>
          </div>
        </nav>

        <Card className="relative overflow-hidden">
          <div className="absolute left-0 top-10 h-1 w-full dna-line" />
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"
              >
                <Sparkles className="h-4 w-4" />
                Advanced AI-enabled protein engineering and decision analytics
              </motion.p>
              <h2 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
                Engineer complex protein reagents with animated design intelligence.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                A portfolio-grade demonstration platform for construct design,
                complex protein panels, in-silico design, bioinformatics,
                expression strategy, automation readiness, developability risk,
                purification planning, and reusable scientific decision workflows.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Construct design",
                  "Membrane proteins",
                  "Homologue search",
                  "Developability",
                  "Automation workflow",
                  "AI recommendation",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <FloatingProteinScene />
          </div>
        </Card>

        <section className="mt-8 grid gap-5 md:grid-cols-5">
          {[
            ["Constructs", "184", Dna],
            ["Protein classes", "9", Boxes],
            ["Design rules", "84", GitBranch],
            ["Automation score", "91%", Activity],
            ["Module maturity", `${averageMaturity}%`, BadgeCheck],
          ].map(([label, value, Icon]) => (
            <Card key={label}>
              <Icon className="mb-4 h-7 w-7 text-cyan-300" />
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="mt-1 text-sm text-slate-400">{label}</p>
            </Card>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card>
            <div className="mb-5 flex items-center gap-3">
              <Search className="h-6 w-6 text-cyan-300" />
              <h3 className="text-xl font-bold text-white">
                Advanced module search
              </h3>
            </div>

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search construct, membrane, automation, homologue, developability..."
              className="mb-4 w-full rounded-2xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none focus:border-cyan-300"
            />

            <div className="mb-5 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold ${
                    activeCategory === cat
                      ? "bg-cyan-300 text-slate-950"
                      : "border border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid gap-4">
              {filteredModules.map((module) => {
                const Icon = module.icon;
                return (
                  <motion.div
                    key={module.title}
                    whileHover={{ scale: 1.02, x: 6 }}
                    className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4"
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <Icon className="h-5 w-5 text-cyan-300" />
                      <h4 className="font-semibold text-white">
                        {module.title}
                      </h4>
                    </div>
                    <p className="mb-2 text-xs uppercase tracking-[0.18em] text-purple-200">
                      {module.category}
                    </p>
                    <p className="text-sm leading-6 text-slate-300">
                      {module.text}
                    </p>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${module.maturity}%` }}
                        transition={{ duration: 1.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-purple-300 to-emerald-300"
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-400">
                      Module maturity: {module.maturity}%
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </Card>

          <div className="grid gap-6">
            <Card>
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
                <ShieldCheck className="h-6 w-6 text-cyan-300" />
                Construct readiness radar
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={constructData}>
                    <PolarGrid stroke="#475569" />
                    <PolarAngleAxis dataKey="name" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                    <Radar
                      name="Readiness"
                      dataKey="score"
                      stroke="#22d3ee"
                      fill="#22d3ee"
                      fillOpacity={0.25}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <Network className="h-6 w-6 text-cyan-300" />
              Protein panel coverage
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={panelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="class" tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="constructs" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <Cpu className="h-6 w-6 text-cyan-300" />
              Workflow confidence
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={workflowData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="stage" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="confidence"
                    stroke="#a78bfa"
                    strokeWidth={4}
                    dot={{ r: 5, fill: "#22d3ee" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <FlaskRound className="h-6 w-6 text-cyan-300" />
              Expression host comparison
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={expressionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="host" tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="yield" fill="#34d399" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="risk" fill="#fb7185" radius={[8, 8, 0, 0]} />
                  <Line type="monotone" dataKey="cost" stroke="#f59e0b" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <AlertTriangle className="h-6 w-6 text-cyan-300" />
              Construct risk decomposition
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={95}
                    label
                  >
                    {riskData.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <Gauge className="h-6 w-6 text-cyan-300" />
              Feasibility matrix
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid stroke="#334155" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="Risk"
                    tick={{ fill: "#cbd5e1", fontSize: 11 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Value"
                    tick={{ fill: "#cbd5e1", fontSize: 11 }}
                  />
                  <ZAxis type="number" dataKey="z" range={[80, 280]} />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={scatterData} fill="#22d3ee" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <ShieldAlert className="h-6 w-6 text-cyan-300" />
              Developability liability dashboard
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={liabilityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="feature" tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="score" fill="#60a5fa" radius={[8, 8, 0, 0]} />
                  <Line type="monotone" dataKey="threshold" stroke="#fb7185" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <ClipboardCheck className="h-6 w-6 text-cyan-300" />
              Decision outcome distribution
            </h3>
            <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={decisionData}
                      dataKey="value"
                      nameKey="label"
                      innerRadius={45}
                      outerRadius={95}
                      label
                    >
                      {decisionData.map((entry, index) => (
                        <Cell key={entry.label} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {decisionData.map((item, index) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-white">{item.label}</p>
                      <p className="text-cyan-200">{item.value}%</p>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1 }}
                        style={{ background: colors[index % colors.length] }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <LineChartIcon className="h-6 w-6 text-cyan-300" />
              Portfolio execution timeline
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="design" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="search" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="clone" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expression" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="qc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb7185" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#fb7185" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="week" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="design" stroke="#22d3ee" fill="url(#design)" />
                  <Area type="monotone" dataKey="search" stroke="#f59e0b" fill="url(#search)" />
                  <Area type="monotone" dataKey="clone" stroke="#a78bfa" fill="url(#clone)" />
                  <Area type="monotone" dataKey="expression" stroke="#34d399" fill="url(#expression)" />
                  <Area type="monotone" dataKey="qc" stroke="#fb7185" fill="url(#qc)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-white">
              <Microscope className="h-6 w-6 text-cyan-300" />
              AI-ranked construct recommendations and results
            </h3>
            <div className="grid gap-4 lg:grid-cols-3">
              {constructExamples.map((item) => (
                <motion.div
                  key={item.name}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="rounded-2xl border border-slate-700 bg-slate-950/60 p-5"
                >
                  <p className="mb-2 rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                    {item.type}
                  </p>
                  <h4 className="text-lg font-bold text-white">{item.name}</h4>
                  <div className="my-4 h-2 overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 1.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-purple-300 to-emerald-300"
                    />
                  </div>
                  <p className="mb-3 text-sm font-semibold text-emerald-200">
                    Result: {item.decision}
                  </p>
                  <p className="text-sm leading-6 text-slate-300">{item.strategy}</p>
                  <div className="mt-4 rounded-xl bg-white/5 p-3 text-sm text-slate-300">
                    <strong className="text-white">Score:</strong> {item.score}/100
                    <br />
                    <strong className="text-white">Risk:</strong> {item.risk}
                    <br />
                    <strong className="text-white">Value:</strong> {item.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <Card>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-white">
              <Beaker className="h-6 w-6 text-cyan-300" />
              Advanced protein engineering workflow
            </h3>
            <div className="space-y-4">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-slate-700 bg-slate-950/50 p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-300 font-black text-slate-950">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{step}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-white">
              <FileText className="h-6 w-6 text-cyan-300" />
              Competency and capability keyword bank
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs text-cyan-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-4">
          {[
            {
              icon: Binary,
              title: "Sequence intelligence",
              text: "Compare domain architecture, conserved motifs, isoforms, variants, hydrophobic stretches, and unstable segments.",
            },
            {
              icon: Puzzle,
              title: "Design decision logic",
              text: "Explain why each tag, linker, boundary, truncation, or host system was selected for experimental feasibility.",
            },
            {
              icon: BookOpen,
              title: "Reusable knowledge base",
              text: "Capture successes and failures so future protein engineering decisions become faster and more evidence-driven.",
            },
            {
              icon: WandSparkles,
              title: "AI-guided rescue",
              text: "Suggest rescue designs for unstable, insoluble, poorly expressed, or assay-incompatible constructs.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <Icon className="mb-4 h-8 w-8 text-cyan-300" />
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-300">{item.text}</p>
              </Card>
            );
          })}
        </section>

        <footer className="mt-10 rounded-3xl border border-slate-700 bg-slate-950/70 p-6 text-center text-sm text-slate-400">
          Built for application demonstration: protein engineering, construct
          design, computational biology, laboratory automation, AI-enabled
          molecular design, developability analytics, and advanced scientific
          decision intelligence. © aAidea Ltd.
        </footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);

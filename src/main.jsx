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
  TestTube2,
  Bot,
  WandSparkles,
  Target,
  Orbit,
  ScanSearch,
  LineChart as LineChartIcon,
  TableProperties,
  Rocket,
  FlaskRound,
  BadgeCheck,
  AlertTriangle,
  BookOpen,
  Puzzle,
  Zap,
  BarChart3,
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
} from "recharts";
import "./index.css";

const modules = [
  {
    title: "Construct Design Engine",
    icon: Dna,
    category: "Molecular Biology",
    text: "Design domain boundaries, tags, linkers, truncations, secretion signals, codon strategy, and assay-ready constructs.",
  },
  {
    title: "Complex Protein Panel Builder",
    icon: Boxes,
    category: "Protein Engineering",
    text: "Prioritise multidomain, multisubunit, membrane-associated, orthologue, isoform, and variant panels for discovery projects.",
  },
  {
    title: "AI Protein Design Workspace",
    icon: Brain,
    category: "AI Design",
    text: "Integrate AlphaFold-style structure interpretation, PyMOL-like visual review, homology logic, and AI-assisted design ranking.",
  },
  {
    title: "Expression Strategy Optimiser",
    icon: FlaskConical,
    category: "Wet Lab",
    text: "Match construct architecture to bacterial, insect, mammalian, or cell-free expression and downstream purification constraints.",
  },
  {
    title: "Automation Workflow Mapper",
    icon: Workflow,
    category: "Automation",
    text: "Convert construct and cloning decisions into high-throughput experimental workflows compatible with laboratory automation.",
  },
  {
    title: "Reusable Data Integrity Hub",
    icon: Database,
    category: "Data",
    text: "Capture construct metadata, sequence provenance, expression outcomes, assay context, and project recommendations.",
  },
  {
    title: "Orthologue and Homologue Search",
    icon: ScanSearch,
    category: "Bioinformatics",
    text: "Simulate BLAST-style searches across orthologues, homologues, isoforms, and disease-relevant variants.",
  },
  {
    title: "Membrane Protein Risk Profiler",
    icon: Layers,
    category: "Protein Engineering",
    text: "Flag transmembrane regions, disordered loops, glycosylation risks, expression burden, and solubilisation constraints.",
  },
  {
    title: "Antigen Design Prioritiser",
    icon: Target,
    category: "Discovery",
    text: "Rank antigen candidates by epitope exposure, stability, expression feasibility, construct diversity, and assay usefulness.",
  },
  {
    title: "Laboratory Automation Translator",
    icon: Bot,
    category: "Automation",
    text: "Translate selected designs into plate-ready workflows, clone IDs, QC gates, expression batches, and review checkpoints.",
  },
  {
    title: "AI Recommendation Report",
    icon: FileText,
    category: "Communication",
    text: "Generate clear scientific recommendations for construct selection, risk mitigation, and next experimental steps.",
  },
  {
    title: "Technology Landscape Monitor",
    icon: Rocket,
    category: "Innovation",
    text: "Track emerging vendors, protein design methods, reagent technologies, automation tools, and external collaboration options.",
  },
];

const constructData = [
  { name: "Solubility", score: 82 },
  { name: "Expression", score: 74 },
  { name: "Stability", score: 88 },
  { name: "Assay Fit", score: 91 },
  { name: "Purification", score: 78 },
  { name: "Automation", score: 85 },
];

const panelData = [
  { class: "Single domain", constructs: 18 },
  { class: "Multidomain", constructs: 24 },
  { class: "Multisubunit", constructs: 15 },
  { class: "Membrane", constructs: 12 },
  { class: "Orthologues", constructs: 22 },
  { class: "Variants", constructs: 30 },
];

const workflowData = [
  { stage: "Design", confidence: 72 },
  { stage: "Clone", confidence: 78 },
  { stage: "Express", confidence: 69 },
  { stage: "Purify", confidence: 75 },
  { stage: "QC", confidence: 84 },
  { stage: "Assay", confidence: 88 },
];

const expressionData = [
  { host: "E. coli", yield: 38, risk: 67 },
  { host: "Insect", yield: 71, risk: 38 },
  { host: "Mammalian", yield: 84, risk: 31 },
  { host: "Cell-free", yield: 55, risk: 49 },
];

const riskData = [
  { name: "Disorder", value: 22 },
  { name: "Hydrophobicity", value: 31 },
  { name: "Glycosylation", value: 17 },
  { name: "Aggregation", value: 21 },
  { name: "Toxicity", value: 9 },
];

const scatterData = [
  { x: 20, y: 80, z: 80, name: "Construct A" },
  { x: 45, y: 60, z: 120, name: "Construct B" },
  { x: 70, y: 40, z: 90, name: "Construct C" },
  { x: 35, y: 90, z: 160, name: "Construct D" },
  { x: 85, y: 55, z: 110, name: "Construct E" },
  { x: 58, y: 72, z: 130, name: "Construct F" },
];

const timelineData = [
  { week: "W1", design: 18, clone: 4, expression: 0 },
  { week: "W2", design: 34, clone: 14, expression: 3 },
  { week: "W3", design: 51, clone: 29, expression: 10 },
  { week: "W4", design: 68, clone: 43, expression: 18 },
  { week: "W5", design: 86, clone: 61, expression: 32 },
  { week: "W6", design: 100, clone: 78, expression: 49 },
];

const constructExamples = [
  {
    name: "Membrane receptor ectodomain panel",
    type: "Membrane-associated, multidomain",
    score: 88,
    strategy: "Boundary trimming, secretion signal, Fc/His tag alternatives, glycosylation-aware mammalian expression.",
    risk: "Medium",
    value: "Antigen generation and binding assay support",
  },
  {
    name: "Multisubunit enzyme complex",
    type: "Multisubunit",
    score: 76,
    strategy: "Co-expression design, stoichiometry tracking, linker-free native assembly, orthologue rescue options.",
    risk: "High",
    value: "Mechanistic biochemistry and discovery screening",
  },
  {
    name: "Variant and isoform reagent set",
    type: "Panel design",
    score: 93,
    strategy: "BLAST-informed homologue search, isoform comparison, conserved-domain mapping, variant prioritisation.",
    risk: "Low",
    value: "Reagent diversity and selectivity profiling",
  },
  {
    name: "Disordered antigen rescue construct",
    type: "AI-rescued construct",
    score: 81,
    strategy: "Remove unstable terminal segments, preserve exposed epitopes, add solubility tag, compare orthologue boundaries.",
    risk: "Medium",
    value: "Improved expression while retaining biological relevance",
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
  "BLAST",
  "Orthologues",
  "Homologues",
  "Isoforms",
  "Variants",
  "AlphaFold",
  "PyMOL-style review",
  "Python",
  "Data visualisation",
  "Spotfire-style analytics",
  "Workflow automation",
  "Data integrity",
  "AI/ML-enabled design",
  "Laboratory automation",
  "High-throughput expression",
  "Scientific recommendations",
];

const workflowSteps = [
  "Search internal and external sequence databases for orthologues, homologues, isoforms, and variants.",
  "Define construct boundaries, tags, linkers, truncations, secretion signals, and expression hosts.",
  "Use structure-informed logic to flag disordered regions, exposed epitopes, membrane-proximal regions, and unstable designs.",
  "Generate a construct panel ranked by feasibility, reagent value, expression risk, assay fit, and automation readiness.",
  "Translate selected constructs into plate-ready cloning and expression workflows.",
  "Feed experimental outcomes back into a reusable construct-design knowledge base.",
];

const colors = ["#22d3ee", "#a78bfa", "#34d399", "#f59e0b", "#fb7185"];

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

      {[...Array(22)].map((_, i) => (
        <motion.div
          key={i}
          className="protein-node absolute rounded-full"
          style={{
            width: `${18 + (i % 5) * 5}px`,
            height: `${18 + (i % 5) * 5}px`,
            left: `${10 + ((i * 19) % 76)}%`,
            top: `${10 + ((i * 31) % 74)}%`,
            background:
              i % 3 === 0
                ? "radial-gradient(circle, #22d3ee, rgba(8,47,73,0.1))"
                : i % 3 === 1
                ? "radial-gradient(circle, #a78bfa, rgba(59,7,100,0.1))"
                : "radial-gradient(circle, #34d399, rgba(6,78,59,0.1))",
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, i % 2 === 0 ? 12 : -12, 0],
            scale: [1, 1.25, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + (i % 6),
            delay: i * 0.1,
          }}
        />
      ))}

      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">
          Molecular animation
        </p>
        <p className="mt-1 text-sm text-slate-300">
          Construct candidates mapped across stability, expression, assay fit,
          and automation readiness.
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

  const generateReport = () => {
    const report = `
aAidea Protein Engineering Studio Advanced Report

Purpose:
This prototype demonstrates an AI-enabled construct design and protein engineering workflow for complex reagent generation.

Advanced modules:
- Construct design engine
- Complex protein panel builder
- AI protein design workspace
- Expression strategy optimiser
- Automation workflow mapper
- Reusable data integrity hub
- Orthologue and homologue search
- Membrane protein risk profiler
- Antigen design prioritiser
- Laboratory automation translator
- AI recommendation report
- Technology landscape monitor

Analysis outputs:
- Construct readiness radar
- Protein panel coverage
- Workflow confidence curve
- Expression host comparison
- Construct risk decomposition
- Construct feasibility matrix
- Portfolio execution timeline

Suggested positioning:
This app demonstrates the ability to bridge molecular biology, protein engineering, construct design, bioinformatics, AI/ML, data analysis, laboratory automation logic, and cross-functional scientific communication.
`;
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const element = document.createElement("a");
    element.href = url;
    element.download = "aaidea-protein-engineering-advanced-report.txt";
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
              Export report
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
                Advanced AI-enabled molecular biology and protein design
              </motion.p>
              <h2 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
                Engineer complex protein reagents with colourful, data-rich design intelligence.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                A portfolio-grade demonstration platform for construct design,
                protein panels, in-silico design, expression strategy,
                automation readiness, database search, and reusable scientific
                decision workflows.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Construct design",
                  "Membrane proteins",
                  "AlphaFold logic",
                  "BLAST-style search",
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

        <section className="mt-8 grid gap-5 md:grid-cols-4">
          {[
            ["Constructs", "184", Dna],
            ["Protein classes", "9", Boxes],
            ["Design rules", "64", GitBranch],
            ["Automation score", "91%", Activity],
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
              placeholder="Search construct, membrane, automation, AlphaFold, BLAST..."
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
                <BarChart data={expressionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="host" tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="yield" fill="#34d399" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="risk" fill="#fb7185" radius={[8, 8, 0, 0]} />
                </BarChart>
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
                  <ZAxis type="number" dataKey="z" range={[80, 260]} />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={scatterData} fill="#22d3ee" />
                </ScatterChart>
              </ResponsiveContainer>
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
                    <linearGradient id="clone" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expression" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="week" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="design" stroke="#22d3ee" fill="url(#design)" />
                  <Area type="monotone" dataKey="clone" stroke="#a78bfa" fill="url(#clone)" />
                  <Area type="monotone" dataKey="expression" stroke="#34d399" fill="url(#expression)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-white">
              <Microscope className="h-6 w-6 text-cyan-300" />
              AI-ranked construct recommendations
            </h3>
            <div className="grid gap-4 lg:grid-cols-4">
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
              Discovery-portfolio-aligned advanced workflow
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
              ATS and competency keyword bank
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

        <section className="mt-8 grid gap-6 md:grid-cols-3">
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
          molecular design, and advanced scientific analytics. © aAidea Ltd.
        </footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);

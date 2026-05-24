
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

} from "recharts";

import "./index.css";

const modules = [

  {

    title: "Construct Design",

    icon: Dna,

    text: "Design domain boundaries, tags, linkers, truncations, secretion signals, codon strategy, and assay-ready constructs.",

  },

  {

    title: "Complex Protein Panels",

    icon: Boxes,

    text: "Prioritise multidomain, multisubunit, membrane-associated, orthologue, isoform, and variant panels for discovery projects.",

  },

  {

    title: "In-Silico Protein Design",

    icon: Brain,

    text: "Integrate AlphaFold-style structure interpretation, PyMOL-like visual review, homology logic, and AI-assisted design ranking.",

  },

  {

    title: "Expression Strategy",

    icon: FlaskConical,

    text: "Match construct architecture to bacterial, insect, mammalian, or cell-free expression and downstream purification constraints.",

  },

  {

    title: "Automation Readiness",

    icon: Workflow,

    text: "Convert construct and cloning decisions into high-throughput experimental workflows compatible with laboratory automation.",

  },

  {

    title: "Data Reuse and Integrity",

    icon: Database,

    text: "Capture construct metadata, sequence provenance, expression outcomes, assay context, and project recommendations.",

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

const constructExamples = [

  {

    name: "Membrane receptor ectodomain panel",

    type: "Membrane-associated, multidomain",

    strategy: "Boundary trimming, secretion signal, Fc/His tag alternatives, glycosylation-aware mammalian expression.",

    risk: "Medium",

    value: "Antigen generation and binding assay support",

  },

  {

    name: "Multisubunit enzyme complex",

    type: "Multisubunit",

    strategy: "Co-expression design, stoichiometry tracking, linker-free native assembly, orthologue rescue options.",

    risk: "High",

    value: "Mechanistic biochemistry and discovery screening",

  },

  {

    name: "Variant and isoform reagent set",

    type: "Panel design",

    strategy: "BLAST-informed homologue search, isoform comparison, conserved-domain mapping, variant prioritisation.",

    risk: "Low",

    value: "Reagent diversity and selectivity profiling",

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

  "BLAST",

  "Orthologues",

  "Isoforms",

  "Variants",

  "AlphaFold",

  "PyMOL-style review",

  "Python",

  "Data visualisation",

  "Workflow automation",

  "Data integrity",

  "AI/ML-enabled design",

];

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

function App() {

  const [query, setQuery] = useState("");

  const filteredModules = useMemo(() => {

    return modules.filter((m) =>

      `${m.title} ${m.text}`.toLowerCase().includes(query.toLowerCase())

    );

  }, [query]);

  const generateReport = () => {

    const report = `

aAidea Protein Engineering Studio Report

Purpose:

This prototype demonstrates an AI-enabled construct design and protein engineering workflow for complex reagent generation.

Core capabilities:

- Construct design and molecular biology planning

- Complex protein panel strategy

- In-silico protein design interpretation

- BLAST/homology/isoform/variant logic

- Expression and automation readiness

- Data reuse, integrity, and project recommendations

Suggested application positioning:

This app demonstrates the ability to bridge molecular biology, computational design, data analysis, laboratory automation logic, and cross-functional communication.

`;

    const blob = new Blob([report], { type: "text/plain" });

    const url = URL.createObjectURL(blob);

    const element = document.createElement("a");

    element.href = url;

    element.download = "aaidea-protein-engineering-report.txt";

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

          <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-center">

            <div className="relative z-10">

              <motion.p

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"

              >

                <Sparkles className="h-4 w-4" />

                AI-enabled molecular biology and construct design

              </motion.p>

              <h2 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">

                Design, prioritise, and track engineered protein reagents for

                discovery.

              </h2>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">

                A demonstration platform for construct design, complex protein

                panels, in-silico protein engineering, expression planning,

                automation readiness, and reusable scientific data workflows.

              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                {["Constructs", "Membrane proteins", "AlphaFold logic", "Python analytics"].map(

                  (item) => (

                    <span

                      key={item}

                      className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100"

                    >

                      {item}

                    </span>

                  )

                )}

              </div>

            </div>

            <div className="relative mx-auto h-80 w-full max-w-sm">

              {[...Array(14)].map((_, i) => (

                <motion.div

                  key={i}

                  className="protein-node absolute h-8 w-8 rounded-full"

                  style={{

                    left: `${20 + ((i * 17) % 62)}%`,

                    top: `${15 + ((i * 29) % 68)}%`,

                  }}

                  animate={{

                    y: [0, -18, 0],

                    scale: [1, 1.15, 1],

                  }}

                  transition={{

                    repeat: Infinity,

                    duration: 3 + (i % 5),

                    delay: i * 0.15,

                  }}

                />

              ))}

              <motion.div

                animate={{ rotate: [0, 360] }}

                transition={{ repeat: Infinity, duration: 26, ease: "linear" }}

                className="absolute inset-8 rounded-full border border-cyan-300/20"

              />

              <motion.div

                animate={{ rotate: [360, 0] }}

                transition={{ repeat: Infinity, duration: 18, ease: "linear" }}

                className="absolute inset-16 rounded-full border border-blue-300/20"

              />

            </div>

          </div>

        </Card>

        <section className="mt-8 grid gap-5 md:grid-cols-4">

          {[

            ["Constructs", "121", Dna],

            ["Protein classes", "6", Boxes],

            ["Design rules", "38", GitBranch],

            ["Automation score", "85%", Activity],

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

                Capability search

              </h3>

            </div>

            <input

              value={query}

              onChange={(e) => setQuery(e.target.value)}

              placeholder="Search construct, membrane, automation, AlphaFold..."

              className="mb-5 w-full rounded-2xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none focus:border-cyan-300"

            />

            <div className="grid gap-4">

              {filteredModules.map((module) => {

                const Icon = module.icon;

                return (

                  <motion.div

                    key={module.title}

                    whileHover={{ scale: 1.02 }}

                    className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4"

                  >

                    <div className="mb-2 flex items-center gap-3">

                      <Icon className="h-5 w-5 text-cyan-300" />

                      <h4 className="font-semibold text-white">

                        {module.title}

                      </h4>

                    </div>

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

                    <PolarGrid />

                    <PolarAngleAxis dataKey="name" tick={{ fill: "#cbd5e1", fontSize: 12 }} />

                    <Radar

                      name="Readiness"

                      dataKey="score"

                      stroke="#67e8f9"

                      fill="#67e8f9"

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

                  <Bar dataKey="constructs" fill="#67e8f9" radius={[8, 8, 0, 0]} />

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

                    stroke="#67e8f9"

                    strokeWidth={4}

                    dot={{ r: 5 }}

                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </Card>

        </section>

        <section className="mt-8">

          <Card>

            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-white">

              <Microscope className="h-6 w-6 text-cyan-300" />

              Example construct recommendations

            </h3>

            <div className="grid gap-4 lg:grid-cols-3">

              {constructExamples.map((item) => (

                <motion.div

                  key={item.name}

                  whileHover={{ y: -6 }}

                  className="rounded-2xl border border-slate-700 bg-slate-950/60 p-5"

                >

                  <p className="mb-2 rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">

                    {item.type}

                  </p>

                  <h4 className="text-lg font-bold text-white">{item.name}</h4>

                  <p className="mt-3 text-sm leading-6 text-slate-300">

                    {item.strategy}

                  </p>

                  <div className="mt-4 rounded-xl bg-white/5 p-3 text-sm text-slate-300">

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

              GSK-role-aligned workflow

            </h3>

            <div className="space-y-4">

              {[

                "Search internal and external sequence databases for orthologues, homologues, isoforms, and variants.",

                "Define construct boundaries, tags, linkers, truncations, secretion signals, and expression hosts.",

                "Use structure-informed logic to flag disordered regions, exposed epitopes, membrane-proximal regions, and unstable designs.",

                "Generate a construct panel ranked by feasibility, reagent value, expression risk, assay fit, and automation readiness.",

                "Feed experimental outcomes back into a reusable construct-design knowledge base.",

              ].map((step, index) => (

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

              ATS keyword bank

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

        <footer className="mt-10 rounded-3xl border border-slate-700 bg-slate-950/70 p-6 text-center text-sm text-slate-400">

          Built for application demonstration: protein engineering, construct

          design, computational biology, laboratory automation, and AI-enabled

          molecular design. © aAidea Ltd.

        </footer>

      </section>

    </main>

  );

}

createRoot(document.getElementById("root")).render(<App />);


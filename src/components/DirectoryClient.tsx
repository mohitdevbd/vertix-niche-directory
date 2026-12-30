"use client";

import { useState, useMemo } from "react";
import {
  Search,
  ArrowUp,
  Briefcase,
  Sparkles,
  Calculator,
  Plus,
  CheckCircle2,
  MapPin,
  DollarSign,
  X,
  Loader2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { AI_TOOLS, NICHE_JOBS } from "@/data/directoryData";

type HubTab = "directory" | "jobs" | "tools";

export default function DirectoryClient() {
  const [activeTab, setActiveTab] = useState<HubTab>("directory");
  const [search, setSearch] = useState("");
  const [vertical, setVertical] = useState<string>("All");
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});
  const [appliedJobIds, setAppliedJobIds] = useState<Record<string, boolean>>({});

  // Micro-Tool State: Fractional vs Full-Time Calculator
  const [fullTimeSalary, setFullTimeSalary] = useState(240000);
  const [fractionalMonthly, setFractionalMonthly] = useState(7500);

  // Submit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [submitKind, setSubmitKind] = useState<"tool" | "job">("tool");
  const [submitTitle, setSubmitTitle] = useState("");
  const [submitOrg, setSubmitOrg] = useState("");
  const [submitEmail, setSubmitEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter((tool) => {
      const matchesVertical = vertical === "All" || tool.vertical === vertical;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.vertical.toLowerCase().includes(q);
      return matchesVertical && matchesSearch;
    });
  }, [search, vertical]);

  const filteredJobs = useMemo(() => {
    const q = search.toLowerCase();
    return NICHE_JOBS.filter(
      (j) =>
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.vertical.toLowerCase().includes(q)
    );
  }, [search]);

  const fractionalSavings = useMemo(() => {
    const loadedFullTime = Math.round(fullTimeSalary * 1.25); // salary + payroll tax + benefits
    const fractionalAnnual = fractionalMonthly * 12;
    const savings = Math.max(0, loadedFullTime - fractionalAnnual);
    const pct = Math.round((savings / loadedFullTime) * 100);
    return { loadedFullTime, fractionalAnnual, savings, pct };
  }, [fullTimeSalary, fractionalMonthly]);

  function toggleUpvote(id: string) {
    setUpvotedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleSubmission(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: submitKind,
          title: submitTitle,
          urlOrCompany: submitOrg,
          email: submitEmail,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitSuccess(`${data.message} (ID: ${data.listingId})`);
        setSubmitTitle("");
        setSubmitOrg("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-zinc-950">
                Vertix<span className="text-blue-600">Hub</span>
              </span>
              <span className="ml-2 hidden rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-zinc-600 sm:inline-block">
                Curated Vertical AI &amp; Talent
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmitSuccess(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Submit Tool / Post Job
            </button>
          </div>
        </div>
      </header>

      {/* Hero + Instant Search + Hub Switcher */}
      <section className="border-b border-zinc-200 bg-white py-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
            <Sparkles className="h-3.5 w-3.5" />
            100% Human-Vetted Directory • High-Signal Jobs • Free ROI Micro-Tools
          </div>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl">
            Discover Vetted <span className="text-blue-600">Vertical AI Tools</span> &amp; Fractional Talent
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Curated software for Healthcare, Legal, Construction, Finance, and E-Commerce operators—paired with a
            high-signal fractional executive job board and free interactive calculators.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-7 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search AI tools, HIPAA software, Fractional CFO, Senior Care..."
                className="w-full rounded-2xl border border-zinc-300 bg-zinc-50 py-3.5 pl-11 pr-4 text-sm font-medium text-zinc-900 shadow-sm focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>
          </div>

          {/* 3-in-1 Hub Tabs */}
          <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-2xl bg-zinc-100 p-1.5">
            {[
              { id: "directory" as HubTab, label: "Vertical AI Tools (6)", icon: Sparkles },
              { id: "jobs" as HubTab, label: "Fractional & Niche Jobs (4)", icon: Briefcase },
              { id: "tools" as HubTab, label: "Free Micro-Tools", icon: Calculator },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                  activeTab === tab.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* TAB 1: VERTICAL AI DIRECTORY */}
        {activeTab === "directory" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {["All", "Healthcare", "Legal", "Construction", "Finance", "E-Commerce"].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVertical(v)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      vertical === v
                        ? "bg-blue-600 text-white"
                        : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-100"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-zinc-500">
                Showing {filteredTools.length} verified tools
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => {
                const isUpvoted = Boolean(upvotedIds[tool.id]);
                const votes = tool.upvotes + (isUpvoted ? 1 : 0);
                return (
                  <div
                    key={tool.id}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold uppercase text-blue-700">
                              {tool.vertical}
                            </span>
                            {tool.featured && (
                              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                                Featured
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2.5 text-lg font-extrabold text-zinc-950">{tool.name}</h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleUpvote(tool.id)}
                          className={`flex flex-col items-center rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                            isUpvoted
                              ? "border-blue-600 bg-blue-50 text-blue-700"
                              : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300"
                          }`}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          <span>{votes}</span>
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">{tool.tagline}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs">
                      <span className="font-bold text-zinc-800">{tool.pricing}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {tool.compliance}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: NICHE JOB BOARD */}
        {activeTab === "jobs" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-zinc-950">
                Active Fractional Executive &amp; Niche Roles ({filteredJobs.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSubmitKind("job");
                  setSubmitSuccess(null);
                  setModalOpen(true);
                }}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                + Post a Featured Role ($199)
              </button>
            </div>

            {filteredJobs.map((job) => {
              const applied = Boolean(appliedJobIds[job.id]);
              return (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700">{job.type}</span>
                      <span className="text-zinc-500">{job.company}</span>
                      <span className="text-zinc-400">• {job.posted}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-zinc-950">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-600">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <DollarSign className="h-3.5 w-3.5" />
                        {job.comp}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                        {job.location}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAppliedJobIds((prev) => ({ ...prev, [job.id]: true }))}
                    className={`shrink-0 rounded-xl px-5 py-3 text-xs font-extrabold transition ${
                      applied
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-zinc-950 text-white hover:bg-blue-600"
                    }`}
                  >
                    {applied ? "✓ Intro Requested" : "1-Click Apply →"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: FREE INTERACTIVE MICRO-TOOL */}
        {activeTab === "tools" && (
          <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Free SEO Magnet Micro-Tool
            </span>
            <h2 className="mt-3 text-2xl font-black text-zinc-950 sm:text-3xl">
              Fractional Executive vs. Full-Time W-2 Savings Calculator
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Compare total fully-loaded cost (base salary + 25% payroll taxes &amp; benefits) against a senior fractional
              leader.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span>Full-Time Exec Base Salary</span>
                    <span className="text-blue-600">${fullTimeSalary.toLocaleString()}/yr</span>
                  </div>
                  <input
                    type="range"
                    min={150000}
                    max={400000}
                    step={10000}
                    value={fullTimeSalary}
                    onChange={(e) => setFullTimeSalary(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span>Fractional Monthly Retainer</span>
                    <span className="text-blue-600">${fractionalMonthly.toLocaleString()}/mo</span>
                  </div>
                  <input
                    type="range"
                    min={3500}
                    max={15000}
                    step={500}
                    value={fractionalMonthly}
                    onChange={(e) => setFractionalMonthly(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-600"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-950 p-6 text-white">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Estimated Annual Cash Saved
                </div>
                <div className="mt-2 text-4xl font-black text-emerald-400">
                  ${fractionalSavings.savings.toLocaleString()}
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  That&apos;s <strong className="text-white">{fractionalSavings.pct}% lower burn</strong> vs a fully
                  loaded W-2 hire (${fractionalSavings.loadedFullTime.toLocaleString()}/yr).
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("jobs")}
                  className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-xs font-extrabold text-white transition hover:bg-blue-500"
                >
                  Browse Vetted Fractional Execs →
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-zinc-200 bg-white py-8 text-center text-xs text-zinc-500">
        © 2026 VertixHub • Curated Niche Directory, Fractional Job Board &amp; SEO Micro-Tools
      </footer>

      {/* Submit Listing Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1 text-zinc-400 hover:bg-zinc-100"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-extrabold text-zinc-950">Submit to VertixHub</h3>
            <p className="mt-1 text-xs text-zinc-500">Get featured in front of 28,000+ vertical operators &amp; founders.</p>

            {submitSuccess ? (
              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                <CheckCircle2 className="mb-1.5 h-5 w-5 text-emerald-600" />
                {submitSuccess}
              </div>
            ) : (
              <form onSubmit={handleSubmission} className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {(["tool", "job"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSubmitKind(k)}
                      className={`rounded-xl py-2.5 text-xs font-bold transition ${
                        submitKind === k ? "bg-blue-600 text-white" : "bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {k === "tool" ? "Submit AI Tool" : "Post Niche Job"}
                    </button>
                  ))}
                </div>
                <input
                  required
                  type="text"
                  placeholder={submitKind === "tool" ? "Tool Name (e.g. MedScribe AI)" : "Role Title (e.g. Fractional CTO)"}
                  value={submitTitle}
                  onChange={(e) => setSubmitTitle(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder={submitKind === "tool" ? "Website URL" : "Company Name"}
                  value={submitOrg}
                  onChange={(e) => setSubmitOrg(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Work Email *"
                  value={submitEmail}
                  onChange={(e) => setSubmitEmail(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 py-3 text-xs font-extrabold text-white transition hover:bg-blue-600 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Listing →"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

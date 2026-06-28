import { useState } from "react";
import { 
  CheckCircle2, AlertCircle, FileText, BadgeAlert, TrendingUp, Sparkles, 
  Info, Shield, Zap, BookOpen, Award, AlertTriangle, CheckCheck, 
  MapPin, ChevronRight, Type, ArrowUpRight
} from "lucide-react";
import { AnalysisResult } from "../types";

interface ReportViewProps {
  result: AnalysisResult;
  onNavigate: (tabId: "improver" | "jobs" | "interview" | "dashboard") => void;
}

function ScoreDial({ score, title, subtitle, stroke }: { score: number; title: string; subtitle: string; stroke: string }) {
  const radius = 45;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 flex flex-col items-center text-center hover:border-blue-300 transition-colors">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="48" cy="48" r={radius} className="stroke-slate-100" strokeWidth="6" fill="none" />
          <circle cx="48" cy="48" r={radius} stroke={stroke} strokeWidth="8" fill="none"
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-xl font-black text-slate-800 tracking-tight">{score}</span>
          <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider">/ 100</span>
        </div>
      </div>
      <h4 className="text-xs font-bold text-slate-800 mt-3">{title}</h4>
      <p className="text-[9px] text-slate-400 font-medium mt-0.5 leading-relaxed">{subtitle}</p>
    </div>
  );
}

function SectionBadge({ status }: { status: string }) {
  if (status?.toLowerCase().includes("present") && status?.toLowerCase().includes("strong")) {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100">{status}</span>;
  }
  if (status?.toLowerCase().includes("present") && status?.toLowerCase().includes("complete")) {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100">{status}</span>;
  }
  if (status?.toLowerCase() === "present") {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-50 text-blue-700 border border-blue-100">{status}</span>;
  }
  if (status?.toLowerCase().includes("weak") || status?.toLowerCase().includes("incomplete")) {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-50 text-amber-700 border border-amber-100">{status}</span>;
  }
  return <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-rose-50 text-rose-700 border border-rose-100">{status || "Missing"}</span>;
}

function getVerdictStyle(status: string) {
  if (status === "Excellent") return { bg: "from-emerald-900 to-emerald-800", badge: "bg-emerald-500" };
  if (status === "Good")      return { bg: "from-blue-900 to-slate-900",    badge: "bg-blue-500" };
  if (status === "Average")   return { bg: "from-amber-900 to-slate-900",   badge: "bg-amber-500" };
  return { bg: "from-rose-900 to-slate-900", badge: "bg-rose-500" };
}

export default function ReportView({ result, onNavigate }: ReportViewProps) {
  const [activeSection, setActiveSection] = useState<"overview" | "details" | "issues" | "roadmap">("overview");

  const ats   = result.overallATSScore ?? result.atsScore ?? 0;
  const match = result.resumeMatch ?? result.resumeQuality ?? 0;
  const kw    = result.keywordScore ?? result.keywordMatch ?? 0;
  const skills= result.skillsScore ?? 0;
  const exp   = result.experienceScore ?? 0;
  const edu   = result.educationScore ?? 0;
  const fmt   = result.formattingScore ?? result.professionalismScore ?? 0;
  const gram  = result.grammarScore ?? result.readabilityScore ?? 0;

  const verdict = result.finalVerdict ?? { status: result.resumeRank ?? "Good", summary: result.resumeSummary ?? "" };
  const vs = getVerdictStyle(verdict.status);

  const sections = result.resumeSections ?? {
    contact: "Unknown", summary: "Unknown", education: "Unknown",
    experience: "Unknown", projects: "Unknown", skills: "Unknown",
    certifications: "Unknown", achievements: "Unknown"
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "details",  label: "Section Analysis" },
    { id: "issues",   label: "Issues & Verbs" },
    { id: "roadmap",  label: "Roadmap" },
  ];

  return (
    <div id="report-view" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
      
      {/* Title Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Detailed AI Compliance Report
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Recruiter-grade audit matching your resume against strict candidate criteria.
          </p>
        </div>
        <button
          onClick={() => onNavigate("dashboard")}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer transition-colors"
        >
          Back to Workspace Dashboard
        </button>
      </div>

      {/* Final Verdict Banner */}
      <div className={`bg-gradient-to-r ${vs.bg} text-white rounded-3xl p-6 sm:p-8 mb-8 flex gap-5 items-start`}>
        <div className={`w-12 h-12 rounded-2xl ${vs.badge} flex items-center justify-center text-white shrink-0 shadow-lg`}>
          <Award className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-white/60 uppercase tracking-wider">Final Verdict</span>
            <span className={`px-3 py-0.5 rounded-full text-xs font-black ${vs.badge} text-white`}>
              {verdict.status}
            </span>
          </div>
          <p className="text-white/90 text-sm sm:text-base font-medium leading-relaxed">
            &ldquo;{verdict.summary || result.resumeSummary}&rdquo;
          </p>
        </div>
      </div>

      {/* 8 Score Dials */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
        <ScoreDial score={ats}   title="ATS Score"    subtitle="Overall ATS compatibility"   stroke="#2563eb" />
        <ScoreDial score={match} title="Resume Match"  subtitle="Industry standard match"     stroke="#4f46e5" />
        <ScoreDial score={kw}    title="Keywords"      subtitle="Keyword density & relevance"  stroke="#059669" />
        <ScoreDial score={skills}title="Skills"        subtitle="Skills completeness"          stroke="#7c3aed" />
        <ScoreDial score={exp}   title="Experience"    subtitle="Experience relevance"         stroke="#0891b2" />
        <ScoreDial score={edu}   title="Education"     subtitle="Education relevance"          stroke="#ca8a04" />
        <ScoreDial score={fmt}   title="Formatting"    subtitle="ATS-friendly structure"       stroke="#d97706" />
        <ScoreDial score={gram}  title="Grammar"       subtitle="Grammar & readability"        stroke="#16a34a" />
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 p-1 bg-white border border-slate-200 rounded-2xl mb-8 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${
              activeSection === tab.id
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ─────────────────────────────────────────────────── */}
      {activeSection === "overview" && (
        <div className="space-y-8 animate-fadeIn">

          {/* Strengths + Weaknesses */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Key Strengths Detected</h3>
                  <p className="text-xxs text-slate-400 mt-0.5">High-impact points currently written correctly</p>
                </div>
              </div>
              <ul className="space-y-4">
                {(result.strengths || []).map((str, idx) => (
                  <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-600 font-medium items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <BadgeAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Critical Improvements Needed</h3>
                  <p className="text-xxs text-slate-400 mt-0.5">Deficiencies that could lead to screening rejections</p>
                </div>
              </div>
              <ul className="space-y-4">
                {(result.weaknesses || []).map((weak, idx) => (
                  <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-600 font-medium items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Skills: Technical, Soft, Recommended */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { label: "Technical Skills Detected", skills: result.technicalSkills || result.skillsDetected || [], color: "emerald", count: true },
              { label: "Soft Skills Detected",       skills: result.softSkills || [],                                               color: "indigo", count: true },
              { label: "Recommended Skills to Add",  skills: result.recommendedSkills || result.missingSkills || [],                color: "rose",   count: false }
            ].map(({ label, skills, color, count }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900">{label}</h3>
                  {count && (
                    <span className={`text-xxs font-extrabold uppercase bg-${color}-50 text-${color}-700 px-2 py-0.5 rounded-md border border-${color}-100`}>
                      {skills.length} Found
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill, idx) => (
                    <span key={idx} className={`px-2.5 py-1 rounded-xl text-xs font-semibold border ${
                      color === "rose"
                        ? "bg-rose-50/10 border-rose-200 text-rose-700 hover:bg-rose-50"
                        : `bg-slate-50 border-slate-200 text-slate-700 hover:border-${color}-300`
                    } transition-colors flex items-center gap-1`}>
                      {color === "rose" && <span className="text-rose-500">+</span>}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Keyword Analysis */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">ATS Search Keyword Analysis</h3>
            <p className="text-xs text-slate-400 mb-6">Presence of recruiter search strings within your bullet definitions</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-emerald-50/20 border border-emerald-100/50">
                <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider block mb-3">✅ Matched Keywords</span>
                <div className="flex flex-wrap gap-1.5">
                  {(result.matchedKeywords || []).length > 0
                    ? (result.matchedKeywords || []).map((kword, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-100 text-emerald-700 text-xs font-medium">{kword}</span>
                      ))
                    : <span className="text-xs text-slate-400 italic">No exact matches parsed.</span>
                  }
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-rose-50/20 border border-rose-100/50">
                <span className="text-xs font-extrabold text-rose-800 uppercase tracking-wider block mb-3">❌ Missing Keywords</span>
                <div className="flex flex-wrap gap-1.5">
                  {(result.missingKeywords || []).length > 0
                    ? (result.missingKeywords || []).map((kword, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-rose-100 text-rose-700 text-xs font-medium">{kword}</span>
                      ))
                    : <span className="text-xs text-slate-400 italic">No missing keywords found.</span>
                  }
                </div>
              </div>
            </div>
          </div>

          {/* Improvement Suggestions */}
          {(result.improvementSuggestions || []).length > 0 && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-1">Top Improvement Suggestions</h3>
              <p className="text-xs text-slate-400 mb-6">AI-generated prioritized action items to boost your ATS score</p>
              <div className="space-y-3">
                {(result.improvementSuggestions || []).map((suggestion, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex gap-3.5 items-start hover:bg-white hover:border-blue-200 transition-all">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">{idx + 1}</span>
                    <p className="text-xs text-slate-700 font-semibold leading-relaxed">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── SECTION ANALYSIS TAB ─────────────────────────────────────────── */}
      {activeSection === "details" && (
        <div className="space-y-8 animate-fadeIn">

          {/* Resume Section Health Table */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">Resume Section Health</h3>
            <p className="text-xs text-slate-400 mb-6">Status of each detected resume section based on ATS parsing</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.entries(sections).map(([key, status]) => (
                <div key={key} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col gap-2">
                  <span className="text-xs font-black text-slate-500 capitalize">{key}</span>
                  <SectionBadge status={status} />
                </div>
              ))}
            </div>
          </div>

          {/* Four detailed analysis panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { key: "experienceAnalysis",   icon: <TrendingUp className="w-5 h-5" />, title: "Experience Analysis",     color: "blue" },
              { key: "projectsAnalysis",      icon: <Zap className="w-5 h-5" />,        title: "Projects Analysis",       color: "indigo" },
              { key: "educationAnalysis",     icon: <BookOpen className="w-5 h-5" />,   title: "Education Analysis",      color: "emerald" },
              { key: "certificationAnalysis", icon: <Shield className="w-5 h-5" />,     title: "Certification Analysis",  color: "amber" }
            ].map(({ key, icon, title, color }) => {
              const panel = (result as any)[key] as { score: number; feedback: string } | undefined;
              if (!panel) return null;
              const circ = 2 * Math.PI * 20;
              const offset = circ - ((panel.score || 0) / 100) * circ;
              const strokeColor = color === "blue" ? "#2563eb" : color === "indigo" ? "#4f46e5" : color === "emerald" ? "#059669" : "#d97706";
              return (
                <div key={key} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex gap-4 items-start">
                  <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r="20" className="stroke-slate-100" strokeWidth="4" fill="none" />
                      <circle cx="28" cy="28" r="20" stroke={strokeColor} strokeWidth="5" fill="none"
                        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <span className="absolute text-xs font-black text-slate-700">{panel.score}</span>
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1`}>
                      <span className={`text-${color}-600`}>{icon}</span>
                      <h4 className="text-sm font-bold text-slate-900">{title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{panel.feedback}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── ISSUES & ACTION VERBS TAB ────────────────────────────────────── */}
      {activeSection === "issues" && (
        <div className="space-y-8 animate-fadeIn">

          {/* Grammar + Formatting Issues */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-5">
                <Type className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-bold text-slate-900">Grammar Issues</h3>
                <span className="ml-auto text-xxs font-extrabold uppercase bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md border border-amber-100">
                  {(result.grammarIssues || []).length} Found
                </span>
              </div>
              {(result.grammarIssues || []).length === 0 ? (
                <div className="flex items-center gap-2 p-4 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-emerald-700 font-semibold">No grammar issues detected — excellent!</span>
                </div>
              ) : (
                <ul className="space-y-2">
                  {(result.grammarIssues || []).map((issue, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-slate-600 items-start p-3 bg-amber-50/20 border border-amber-100/50 rounded-xl">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      {issue}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-5">
                <AlertCircle className="w-5 h-5 text-rose-600" />
                <h3 className="text-sm font-bold text-slate-900">Formatting Issues</h3>
                <span className="ml-auto text-xxs font-extrabold uppercase bg-rose-50 text-rose-700 px-2 py-0.5 rounded-md border border-rose-100">
                  {(result.formattingIssues || []).length} Found
                </span>
              </div>
              {(result.formattingIssues || []).length === 0 ? (
                <div className="flex items-center gap-2 p-4 bg-emerald-50/30 border border-emerald-100 rounded-2xl">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-emerald-700 font-semibold">No formatting issues detected — perfect!</span>
                </div>
              ) : (
                <ul className="space-y-2">
                  {(result.formattingIssues || []).map((issue, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-slate-600 items-start p-3 bg-rose-50/20 border border-rose-100/50 rounded-xl">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      {issue}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Action Verbs Used + Missing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-1">Action Verbs Used</h3>
              <p className="text-xxs text-slate-400 mb-4">Strong action verbs detected in your resume</p>
              <div className="flex flex-wrap gap-1.5">
                {(result.actionVerbsUsed || []).map((verb, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
                    {verb}
                  </span>
                ))}
                {(result.actionVerbsUsed || []).length === 0 && (
                  <span className="text-xs text-slate-400 italic">No strong action verbs detected.</span>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-1">Missing Action Verbs</h3>
              <p className="text-xxs text-slate-400 mb-4">High-impact verbs that would strengthen your bullets</p>
              <div className="flex flex-wrap gap-1.5">
                {(result.missingActionVerbs || []).map((verb, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-xl bg-rose-50/20 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1">
                    <span>+</span>{verb}
                  </span>
                ))}
                {(result.missingActionVerbs || []).length === 0 && (
                  <span className="text-xs text-slate-400 italic">No additional action verbs needed.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ROADMAP TAB ──────────────────────────────────────────────────── */}
      {activeSection === "roadmap" && (
        <div className="animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs mb-8">
            <h3 className="text-base font-bold text-slate-900 mb-1">Career Improvement Roadmap</h3>
            <p className="text-xs text-slate-400 mb-8">Your personalized step-by-step plan to maximize your ATS score and land more interviews</p>
            
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-slate-100" />
              
              <div className="space-y-6">
                {(result.roadmap || []).map((step, idx) => (
                  <div key={idx} className="flex gap-5 relative">
                    {/* Step number circle */}
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0 z-10 shadow-md shadow-blue-100">
                      {step.step}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:bg-white hover:border-blue-200 transition-all">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-3.5 h-3.5 text-blue-600" />
                          <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {(result.roadmap || []).length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    <Info className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-sm">No roadmap generated. Try re-analyzing the resume.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer navigation */}
      <div className="p-6 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
        <div>
          <span className="text-xs font-bold text-blue-400 block uppercase">Ready to implement changes?</span>
          <p className="text-sm text-slate-300 font-medium mt-0.5">Let our AI rewriter upgrade your bullet templates instantly.</p>
        </div>
        <button
          onClick={() => onNavigate("improver")}
          className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-900/40 shrink-0"
        >
          <span>Open AI Rewriter</span>
          <Sparkles className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}

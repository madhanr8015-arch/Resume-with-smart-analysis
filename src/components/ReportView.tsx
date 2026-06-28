import { useState } from "react";
import { CheckCircle2, AlertCircle, FileText, BadgeAlert, TrendingUp, Sparkles, Check, Info } from "lucide-react";
import { AnalysisResult } from "../types";

interface ReportViewProps {
  result: AnalysisResult;
  onNavigate: (tabId: "improver" | "jobs" | "interview" | "dashboard") => void;
}

export default function ReportView({ result, onNavigate }: ReportViewProps) {
  const [copiedRecommendation, setCopiedRecommendation] = useState<number | null>(null);

  const renderScoreDial = (score: number, title: string, subtitle: string, color: string, stroke: string) => {
    const radius = 45;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (score / 100) * circ;

    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col items-center text-center">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r={radius} className="stroke-slate-100" strokeWidth="6" fill="none" />
            <circle 
              cx="56" 
              cy="56" 
              r={radius} 
              stroke={stroke} 
              strokeWidth="8" 
              fill="none" 
              strokeDasharray={circ} 
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-2xl font-black text-slate-800 tracking-tight">{score}</span>
            <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider">/ 100</span>
          </div>
        </div>
        <h4 className="text-sm font-bold text-slate-800 mt-4">{title}</h4>
        <p className="text-xxs text-slate-400 font-medium mt-0.5 leading-relaxed">{subtitle}</p>
      </div>
    );
  };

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

      {/* AI Summary Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50/50 border border-blue-100 rounded-3xl p-6 sm:p-8 mb-10 flex gap-4 sm:gap-6 items-start">
        <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">AI Executive Assessment Summary</span>
          <p className="text-slate-700 text-sm sm:text-base font-medium mt-1.5 leading-relaxed">
            &ldquo;{result.resumeSummary}&rdquo;
          </p>
        </div>
      </div>

      {/* Primary Score Ring Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {renderScoreDial(result.atsScore, "ATS Score", "Overall system parser matching rating", "blue", "#2563eb")}
        {renderScoreDial(result.resumeQuality, "Resume Score", "Quality check, active phrasing, grammar", "indigo", "#4f46e5")}
        {renderScoreDial(result.keywordMatch, "Keyword Match", "Keyword search query alignment rating", "emerald", "#059669")}
        {renderScoreDial(result.readabilityScore, "Readability Score", "White space, margins, size readability", "amber", "#d97706")}
      </div>

      {/* Side-by-side Strengths and Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Strengths Card */}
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
            {result.strengths.map((str, idx) => (
              <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-600 font-medium items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses Card */}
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
            {result.weaknesses.map((weak, idx) => (
              <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-600 font-medium items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Skills Extracted badges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Detected Skills */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Extracted Skills Tagged</h3>
              <p className="text-xxs text-slate-400 mt-0.5">Core competencies successfully parsed on the page</p>
            </div>
            <span className="text-xxs font-extrabold uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-100">
              {result.skillsDetected.length} Found
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.skillsDetected.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold hover:border-emerald-300 transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Gaps suggested */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Missing Standard Skills</h3>
              <p className="text-xxs text-slate-400 mt-0.5">Suggested skills missing for this category profile</p>
            </div>
            <span className="text-xxs font-extrabold uppercase bg-rose-50 text-rose-700 px-2.5 py-1 rounded-md border border-rose-100">
              {result.missingSkills.length} Suggested
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.missingSkills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-xl bg-rose-50/10 border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors flex items-center gap-1">
                <span>+</span>
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Match Keywords Area */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 mb-10">
        <h3 className="text-base font-bold text-slate-900 mb-1">ATS Search Keyword Analysis</h3>
        <p className="text-xs text-slate-400 mb-6">Presence of recruiter search strings within your bullet definitions</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-5 rounded-2xl bg-emerald-50/20 border border-emerald-100/50">
            <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider block mb-3">Matched Search Keywords</span>
            <div className="flex flex-wrap gap-1.5">
              {result.matchedKeywords?.map((keyword, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-100 text-emerald-700 text-xs font-medium">
                  {keyword}
                </span>
              )) || <span className="text-xs text-slate-400 italic">No exact matches parsed.</span>}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50/20 border border-rose-100/50">
            <span className="text-xs font-extrabold text-rose-800 uppercase tracking-wider block mb-3">Missing Search Keywords</span>
            <div className="flex flex-wrap gap-1.5">
              {result.missingKeywords?.map((keyword, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-rose-100 text-rose-700 text-xs font-medium">
                  {keyword}
                </span>
              )) || <span className="text-xs text-slate-400 italic">No missing keywords found.</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Actions recommendations Checklist */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 mb-10">
        <h3 className="text-base font-bold text-slate-900 mb-1">Strategic Action Checklist</h3>
        <p className="text-xs text-slate-400 mb-6">Actionable tasks prioritized by recruitment impact level</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.recommendations.map((rec, idx) => (
            <div key={idx} className="p-4.5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-slate-300 transition-all flex gap-3.5 items-start">
              <span className="text-xl font-extrabold text-slate-300 select-none leading-none mt-0.5">{idx + 1}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                    rec.priority === "High" ? "bg-rose-50 text-rose-700 border border-rose-100" : "bg-slate-100 text-slate-600"
                  }`}>
                    Priority: {rec.priority}
                  </span>
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                    rec.impact === "High" ? "bg-blue-50 text-blue-700 border border-blue-100" : "bg-slate-100 text-slate-600"
                  }`}>
                    Impact: {rec.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">{rec.suggestion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Button footer navigation */}
      <div className="p-6 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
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

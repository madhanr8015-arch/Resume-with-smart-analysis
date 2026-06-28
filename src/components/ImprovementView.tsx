import { useState } from "react";
import { Check, Copy, Download, ArrowLeftRight, Sparkles, FileText, FileCheck, ArrowLeft, MapPin, Lightbulb } from "lucide-react";
import { AnalysisResult } from "../types";

interface ImprovementViewProps {
  result: AnalysisResult;
  onNavigate: (view: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview") => void;
}

export default function ImprovementView({ result, onNavigate }: ImprovementViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const downloadAsTextFile = () => {
    const suggestions = (result.improvementSuggestions || []).map((s, i) => `${i + 1}. ${s}`).join("\n");
    const roadmapSteps = (result.roadmap || []).map(r => `Step ${r.step}: ${r.title}\n   ${r.description}`).join("\n\n");

    const content = `==================================================
AI OPTIMIZED RESUME REWRITE
==================================================

1. PROFESSIONAL SUMMARY
--------------------------------------------------
${result.improvedResume?.improvedSummary || ""}

2. PROFESSIONAL EXPERIENCE BULLETS (STAR FRAMEWORK)
--------------------------------------------------
${result.improvedResume?.improvedExperience || ""}

3. SKILLS INVENTORY (ATS OPTIMIZED)
--------------------------------------------------
${(result.improvedResume?.improvedSkills || []).join(", ")}

4. HIGHLIGHT PROJECTS TEMPLATES
--------------------------------------------------
${result.improvedResume?.improvedProjects || ""}

5. TOP IMPROVEMENT SUGGESTIONS
--------------------------------------------------
${suggestions}

6. CAREER IMPROVEMENT ROADMAP
--------------------------------------------------
${roadmapSteps}

==================================================
Generated via AI Resume Analyzer
==================================================`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "AI_Optimized_Resume_Upgrades.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="improvement-view" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Back Button */}
      <div className="mb-4">
        <button
          onClick={() => onNavigate("dashboard")}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Exit to Workspace Dashboard</span>
        </button>
      </div>
      
      {/* Page Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-blue-600 animate-pulse" />
            <span>AI Resume Improvement Companion</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Compare original resume content with AI rewrites written strictly according to the STAR framework.
          </p>
        </div>
        <button
          onClick={downloadAsTextFile}
          className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl cursor-pointer transition-all flex items-center gap-2 shadow-md shadow-slate-100"
        >
          <Download className="w-4 h-4" />
          <span>Download Optimized Resume (.txt)</span>
        </button>
      </div>

      <div className="space-y-10">

        {/* ── AI Improvement Suggestions ────────────────────────────────── */}
        {(result.improvementSuggestions || []).length > 0 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Top AI Improvement Suggestions</h3>
                <p className="text-xxs text-slate-400 mt-0.5">Prioritized action items to boost your ATS score immediately</p>
              </div>
            </div>
            <div className="space-y-3">
              {(result.improvementSuggestions || []).map((suggestion, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex gap-3.5 items-start hover:bg-white hover:border-amber-200 transition-all">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-black flex items-center justify-center shrink-0">{idx + 1}</span>
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Summary Comparison ───────────────────────────────────────────── */}
        {result.improvedResume && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <span>Professional Summary Optimization</span>
              </h3>
              <button
                onClick={() => copyToClipboard(result.improvedResume!.improvedSummary, "summary")}
                className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedKey === "summary" ? (
                  <><Check className="w-3.5 h-3.5 text-emerald-600" /><span>Copied!</span></>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /><span>Copy Optimized Summary</span></>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="p-5 rounded-2xl bg-rose-50/20 border border-rose-100/50 flex flex-col">
                <span className="text-xxs uppercase tracking-wider font-extrabold text-rose-700 mb-2">Original Summary</span>
                <p className="text-xs text-slate-500 italic leading-relaxed flex-1">
                  &ldquo;{result.improvedResume.originalSummary || "No original summary parsed."}&rdquo;
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-50/20 border border-emerald-100/50 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
                <span className="text-xxs uppercase tracking-wider font-extrabold text-emerald-700 mb-2">AI Optimized (Active Focus)</span>
                <p className="text-xs text-slate-800 font-semibold leading-relaxed flex-1">
                  &ldquo;{result.improvedResume.improvedSummary}&rdquo;
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Experience Bullets Rewriter ──────────────────────────────────── */}
        {result.improvedResume && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-indigo-600" />
                <span>Work Experience Bullets Rewriter</span>
              </h3>
              <button
                onClick={() => copyToClipboard(result.improvedResume!.improvedExperience, "experience")}
                className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedKey === "experience" ? (
                  <><Check className="w-3.5 h-3.5 text-emerald-600" /><span>Copied!</span></>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /><span>Copy Experience Bullets</span></>
                )}
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-150 mb-6">
              <div className="flex gap-2.5 items-start">
                <ArrowLeftRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-slate-800">STAR Methodology Optimization</span>
                  <p className="text-xxs text-slate-400 mt-0.5 leading-relaxed">
                    Notice how boring passive words are replaced with metrics-focused actions. Bold titles highlight business outcomes.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
              <div className="text-xxs uppercase font-black tracking-wider text-slate-500 mb-3 font-sans">Optimized markdown output</div>
              <pre className="text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto pr-2">
                {result.improvedResume.improvedExperience}
              </pre>
            </div>
          </div>
        )}

        {/* ── Projects Showcase Template ────────────────────────────────────── */}
        {result.improvedResume && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>AI Optimized Project Showcase Templates</span>
              </h3>
              <button
                onClick={() => copyToClipboard(result.improvedResume!.improvedProjects, "projects")}
                className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedKey === "projects" ? (
                  <><Check className="w-3.5 h-3.5 text-emerald-600" /><span>Copied!</span></>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /><span>Copy Projects Template</span></>
                )}
              </button>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
              <pre className="text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto pr-2">
                {result.improvedResume.improvedProjects}
              </pre>
            </div>
          </div>
        )}

        {/* ── Career Improvement Roadmap ───────────────────────────────────── */}
        {(result.roadmap || []).length > 0 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-base font-bold text-slate-800 mb-1 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>Your Career Improvement Roadmap</span>
            </h3>
            <p className="text-xxs text-slate-400 mb-8">Personalized step-by-step plan to maximize your ATS score</p>

            <div className="relative">
              <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-slate-100" />
              <div className="space-y-5">
                {(result.roadmap || []).map((step, idx) => (
                  <div key={idx} className="flex gap-5 relative">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0 z-10 shadow-md shadow-blue-100">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:bg-white hover:border-blue-200 transition-all">
                        <h4 className="text-sm font-bold text-slate-900 mb-1">{step.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

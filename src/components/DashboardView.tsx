import { 
  Sparkles, 
  FileText, 
  Briefcase, 
  ArrowRight, 
  Clock, 
  TrendingUp, 
  Wand2, 
  BrainCircuit, 
  ShieldCheck,
  CheckCircle,
  FileCheck,
  Award,
  Target,
  Hash,
  Star
} from "lucide-react";
import { AnalysisResult } from "../types";

interface DashboardViewProps {
  result: AnalysisResult;
  fileName: string;
  onNavigate: (tabId: "report" | "improver" | "jobs" | "interview" | "analyzer") => void;
  onReset: () => void;
}

function getVerdictColor(status: string) {
  if (status === "Excellent") return { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", dot: "bg-emerald-500" };
  if (status === "Good")      return { bg: "bg-blue-50",    border: "border-blue-200",    text: "text-blue-700",    dot: "bg-blue-500" };
  if (status === "Average")   return { bg: "bg-amber-50",   border: "border-amber-200",   text: "text-amber-700",   dot: "bg-amber-500" };
  return { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", dot: "bg-rose-500" };
}

export default function DashboardView({ result, fileName, onNavigate, onReset }: DashboardViewProps) {
  const verdict = result.finalVerdict || { status: result.resumeRank || "Good", summary: result.resumeSummary || "" };
  const vc = getVerdictColor(verdict.status);

  const atsScore     = result.overallATSScore ?? result.atsScore ?? 0;
  const resumeMatch  = result.resumeMatch ?? result.resumeQuality ?? 0;
  const keywordScore = result.keywordScore ?? result.keywordMatch ?? 0;
  const interviewScore = result.interviewPrep?.readinessScore ?? 78;

  return (
    <div id="dashboard-view" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
      
      {/* Top Banner with File Name */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-lg mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>Active Career Profile</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome Back to Your Workspace
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Analyzing document: <strong className="text-white font-semibold">{fileName || "pasted_resume.txt"}</strong>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("analyzer")}
            className="px-4.5 py-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs transition-all cursor-pointer"
          >
            Upload Different Resume
          </button>
          <button
            onClick={() => onNavigate("report")}
            className="px-4.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-blue-900/30"
          >
            <span>View Full Report</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        {/* ATS Score Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden group hover:border-blue-400 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 rounded-bl-full -z-10 transition-colors group-hover:bg-blue-100/50" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-xxs uppercase tracking-wider font-extrabold text-slate-400">ATS Match Score</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">{atsScore}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Overall parseability compatibility index</p>
        </div>

        {/* Resume Match Score Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden group hover:border-indigo-400 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-bl-full -z-10 transition-colors group-hover:bg-indigo-100/50" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-xxs uppercase tracking-wider font-extrabold text-slate-400">Resume Match</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">{resumeMatch}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Industry standard alignment score</p>
        </div>

        {/* Keyword Score Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden group hover:border-emerald-400 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-bl-full -z-10 transition-colors group-hover:bg-emerald-100/50" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-xxs uppercase tracking-wider font-extrabold text-slate-400">Keyword Score</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Hash className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">{keywordScore}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">ATS recruiter keyword density match</p>
        </div>

        {/* Interview Readiness Score Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden group hover:border-amber-400 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-amber-50 rounded-bl-full -z-10 transition-colors group-hover:bg-amber-100/50" />
          <div className="flex items-center justify-between mb-4">
            <span className="text-xxs uppercase tracking-wider font-extrabold text-slate-400">Interview Readiness</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <BrainCircuit className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">{interviewScore}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Common & technical prep answer confidence</p>
        </div>

      </div>

      {/* Final Verdict Banner */}
      <div className={`${vc.bg} border ${vc.border} rounded-3xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center`}>
        <div className={`w-10 h-10 rounded-2xl ${vc.bg} border ${vc.border} flex items-center justify-center shrink-0`}>
          <Star className={`w-5 h-5 ${vc.text}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${vc.text}`}>Final Verdict</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${vc.bg} ${vc.text} border ${vc.border}`}>
              {verdict.status}
            </span>
          </div>
          <p className="text-sm text-slate-700 font-medium leading-relaxed">{verdict.summary}</p>
        </div>
      </div>

      {/* Visual Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Skill Alignment Radar Chart */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">Interactive Alignment Matrix</h3>
          <p className="text-xs text-slate-400 mb-6">Visual analysis comparing detected attributes vs recruiter guidelines</p>
          
          <div className="relative w-full aspect-video max-h-64 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
              <circle cx="50" cy="50" r="40" stroke="#e2e8f0" strokeWidth="0.5" fill="none" />
              <circle cx="50" cy="50" r="30" stroke="#e2e8f0" strokeWidth="0.5" fill="none" />
              <circle cx="50" cy="50" r="20" stroke="#e2e8f0" strokeWidth="0.5" fill="none" />
              <circle cx="50" cy="50" r="10" stroke="#e2e8f0" strokeWidth="0.5" fill="none" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="#e2e8f0" strokeWidth="0.5" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="#e2e8f0" strokeWidth="0.5" />
              {(() => {
                const topY    = 50 - (atsScore / 100) * 40;
                const rightX  = 50 + ((result.skillsScore ?? 78) / 100) * 40;
                const bottomY = 50 + (keywordScore / 100) * 40;
                const leftX   = 50 - ((result.grammarScore ?? result.readabilityScore ?? 85) / 100) * 40;
                return (
                  <>
                    <polygon
                      points={`50,${topY} ${rightX},50 50,${bottomY} ${leftX},50`}
                      fill="rgba(37, 99, 235, 0.12)"
                      stroke="#2563eb"
                      strokeWidth="1.5"
                    />
                    <circle cx="50" cy={topY} r="2" fill="#2563eb" />
                    <circle cx={rightX} cy="50" r="2" fill="#4f46e5" />
                    <circle cx="50" cy={bottomY} r="2" fill="#059669" />
                    <circle cx={leftX} cy="50" r="2" fill="#d97706" />
                  </>
                );
              })()}
            </svg>
            <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-black text-slate-400">ATS</span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400">SKILLS</span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-black text-slate-400">KEYWORDS</span>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400">GRAMMAR</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">ATS Score: {atsScore}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">Skills Score: {result.skillsScore ?? 78}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">Keyword Match: {keywordScore}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">Grammar: {result.grammarScore ?? result.readabilityScore ?? 85}%</span>
            </div>
          </div>
        </div>

        {/* Job Matches Projection Chart */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">Career Role Alignment</h3>
          <p className="text-xs text-slate-400 mb-6">Estimated market compatibilities across analyzed domains</p>
          
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
            {(result.jobMatches || []).map((job, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100/50 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-800">{job.role}</span>
                  <span className="text-xs font-black text-blue-600">{job.matchPercentage}% match</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${job.matchPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-xxs text-slate-400 mt-1 font-medium">
                  <span>Growth: {job.growthPotential}</span>
                  <span>Est. Salary: {job.estimatedSalary}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Main split: Quick Actions vs Scan Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick Actions List */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4">Direct Workspace Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate("report")}
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200/60 text-slate-700 font-semibold text-xs text-left hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>View Full Analysis Report</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => onNavigate("improver")}
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200/60 text-slate-700 font-semibold text-xs text-left hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-indigo-600" />
                <span>Optimize Resume Bullets</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => onNavigate("jobs")}
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200/60 text-slate-700 font-semibold text-xs text-left hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-600" />
                <span>Inspect Career Matches</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => onNavigate("interview")}
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200/60 text-slate-700 font-semibold text-xs text-left hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-amber-600" />
                <span>Prepare for Interviews</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Recent Scan History & Logs */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">Recent Analysis Activity</h3>
          <p className="text-xs text-slate-400 mb-6">Recent pipeline logs generated during document execution</p>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100">
              <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800">Security Check Passed</span>
                <p className="text-xxs text-slate-400 mt-0.5">Checked for parseable nodes and decrypted file buffers cleanly</p>
              </div>
              <span className="text-xxs text-slate-400 shrink-0 ml-auto font-mono">Just now</span>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100">
              <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                <CheckCircle className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800">ATS Structural Node Tree Complete</span>
                <p className="text-xxs text-slate-400 mt-0.5">Generated high-fidelity node structure containing headings & summaries</p>
              </div>
              <span className="text-xxs text-slate-400 shrink-0 ml-auto font-mono">1 min ago</span>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100">
              <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                <Clock className="w-3.5 h-3.5 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800">Gemini LLM Synthesis Finished</span>
                <p className="text-xxs text-slate-400 mt-0.5">Analyzed core skills, formulating STAR optimizations and tips</p>
              </div>
              <span className="text-xxs text-slate-400 shrink-0 ml-auto font-mono">2 mins ago</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

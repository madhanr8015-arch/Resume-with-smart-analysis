import { Briefcase, TrendingUp, DollarSign, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { AnalysisResult } from "../types";

interface JobMatchViewProps {
  result: AnalysisResult;
  onNavigate: (view: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview") => void;
}

export default function JobMatchView({ result, onNavigate }: JobMatchViewProps) {
  return (
    <div id="job-match-view" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Back Button */}
      <div className="mb-4 text-left">
        <button
          onClick={() => onNavigate("dashboard")}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Exit to Workspace Dashboard</span>
        </button>
      </div>
      
      {/* Page Header */}
      <div className="mb-10 text-center sm:text-left">
        <span className="text-blue-600 text-xs font-semibold uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
          Career Placement Models
        </span>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mt-3">
          Market Match Adaptability Recommendations
        </h1>
        <p className="text-sm text-slate-500 mt-1 max-w-xl">
          We scanned your skills inventory against real-world tech specifications. Here are your top career alignments.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {result.jobMatches.map((job, idx) => {
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:border-blue-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Score & Icon header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-blue-600 block leading-none">
                      {job.matchPercentage}%
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400">
                      Match compatibility
                    </span>
                  </div>
                </div>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-slate-900 leading-tight mb-4">
                  {job.role}
                </h3>

                {/* Info Pills */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col gap-1">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-slate-400" />
                      <span>Salary Range</span>
                    </span>
                    <span className="text-xs font-bold text-slate-800 tracking-tight leading-none">
                      {job.estimatedSalary}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col gap-1">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-slate-400" />
                      <span>Career Growth</span>
                    </span>
                    <span className="text-xs font-bold text-slate-800 tracking-tight leading-none">
                      {job.growthPotential}
                    </span>
                  </div>
                </div>

                <hr className="border-slate-100 my-4" />

                {/* Required Skills checklists */}
                <div className="space-y-4">
                  <div>
                    <span className="text-xxs uppercase tracking-wider font-black text-slate-400 block mb-2">Required Core Skills</span>
                    <div className="flex flex-wrap gap-1.5">
                      {job.requiredSkills.map((skill, sIdx) => {
                        const detectedSkills = result.technicalSkills || result.skillsDetected || [];
                        const hasSkill = detectedSkills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase()));
                        return (
                          <span
                            key={sIdx}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1 ${
                              hasSkill 
                                ? "bg-emerald-50 border-emerald-100 text-emerald-700" 
                                : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}
                          >
                            <span className={`w-1 h-1 rounded-full ${hasSkill ? "bg-emerald-500" : "bg-slate-300"}`} />
                            <span>{skill}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {job.missingSkills && job.missingSkills.length > 0 && (
                    <div>
                      <span className="text-xxs uppercase tracking-wider font-black text-slate-400 block mb-2">Missing Skills Tagged</span>
                      <div className="flex flex-wrap gap-1.5">
                        {job.missingSkills.map((skill, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-50 border border-rose-100 text-rose-700 flex items-center gap-1"
                          >
                            <span className="w-1 h-1 rounded-full bg-rose-500" />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>

              <div className="border-t border-slate-100 pt-4 mt-6">
                <p className="text-[10px] text-slate-400 leading-normal italic font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-blue-500" /> Matches candidate profiles sought by hiring teams.
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

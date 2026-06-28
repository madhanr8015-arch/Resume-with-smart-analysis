import { 
  FileCheck, 
  Search, 
  Tag, 
  GitFork, 
  FileText, 
  Briefcase, 
  Wand2 
} from "lucide-react";

export default function Features() {
  const featureList = [
    {
      icon: FileCheck,
      title: "ATS Resume Checker",
      description: "Analyze resume compatibility with major Applicant Tracking Systems and generate a calibrated score from 0 to 100 to guide optimizations.",
      colorClass: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      icon: Search,
      title: "AI Resume Analysis",
      description: "Perform deep, structural evaluation on readability, document flow, formatting anomalies, spelling accuracy, and overall impact.",
      colorClass: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      icon: Tag,
      title: "Keyword Optimization",
      description: "Identify high-demand industry keywords missing from your file and get natural, contextual placement suggestions.",
      colorClass: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      icon: GitFork,
      title: "Skill Gap Analysis",
      description: "Compare your current skill profile against standard requirements for your target roles to pinpoint priority tools and skills to study.",
      colorClass: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      icon: FileText,
      title: "AI Resume Summary Generator",
      description: "Generate punchy, high-impact professional summaries tailored specifically to target job titles to catch recruiter attention in 6 seconds.",
      colorClass: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      icon: Briefcase,
      title: "Job Match Prediction",
      description: "Estimate candidate fit across key technical roles (e.g. Frontend, Backend, Embedded, AI, VLSI) with salary estimates and growth trends.",
      colorClass: "text-cyan-600 bg-cyan-50 border-cyan-100",
    },
    {
      icon: Wand2,
      title: "Resume Improvement Assistant",
      description: "Automatically rewrite weak, passive sentences using active, result-oriented action verbs and the proven STAR recruitment formula.",
      colorClass: "text-rose-600 bg-rose-50 border-rose-100",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-blue-600 text-xs font-semibold tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            Engine Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Comprehensive Resume Assessment Suite
          </h2>
          <p className="text-slate-500 text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Everything you need to beat the filters, impress recruiting coordinators, and fast-track your path to direct interviews.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feature, index) => {
            const IconComponent = feature.icon;
            // Make the first card slightly wider or styled as a hero feature
            const isFirst = index === 0;

            return (
              <div
                key={index}
                className={`group rounded-3xl border border-slate-200/70 p-8 hover:border-blue-400 hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col gap-5 bg-white relative overflow-hidden ${
                  isFirst ? "md:col-span-2 lg:col-span-1 border-blue-100 bg-gradient-to-br from-white to-blue-50/10" : ""
                }`}
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 transition-transform group-hover:scale-105 ${feature.colorClass}`}>
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2.5 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

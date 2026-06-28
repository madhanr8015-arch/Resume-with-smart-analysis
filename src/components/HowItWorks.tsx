import { UploadCloud, Database, Cpu, FileCheck2 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: UploadCloud,
      title: "Upload Resume",
      description: "Drag & drop your current PDF document, or copy-paste plain text directly into our secure scanner interface.",
      accentClass: "bg-blue-500 shadow-blue-200 text-white",
      cardBg: "from-blue-500/5 to-transparent border-blue-100",
    },
    {
      num: "02",
      icon: Database,
      title: "Extract Content",
      description: "Our secure data engine parses your professional summaries, projects, skill tags, and chronological work history.",
      accentClass: "bg-indigo-500 shadow-indigo-200 text-white",
      cardBg: "from-indigo-500/5 to-transparent border-indigo-100",
    },
    {
      num: "03",
      icon: Cpu,
      title: "Run Analysis",
      description: "Gemini AI models execute specialized tests for formatting errors, missing sector keywords, and overall clarity.",
      accentClass: "bg-purple-500 shadow-purple-200 text-white",
      cardBg: "from-purple-500/5 to-transparent border-purple-100",
    },
    {
      num: "04",
      icon: FileCheck2,
      title: "Get Custom Report",
      description: "Unlock an interactive dashboard detailing your ATS match, specific weak sentences, and auto-rewritten suggestions.",
      accentClass: "bg-emerald-500 shadow-emerald-200 text-white",
      cardBg: "from-emerald-500/5 to-transparent border-emerald-100",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-blue-600 text-xs font-semibold tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            Workflow Outline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            How AI Analysis Works
          </h2>
          <p className="text-slate-500 text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Four simple steps to transform your raw career documentation into a resume optimized to pass talent filtering gates.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-0.5 bg-slate-200 -translate-y-12 z-0" />

          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={index}
                className="relative bg-white rounded-3xl border border-slate-200 p-8 flex flex-col gap-6 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group z-10"
              >
                {/* Step indicator and Icon */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md transition-transform group-hover:scale-105 z-10 ${step.accentClass}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-4xl font-black text-slate-100 group-hover:text-blue-500/10 transition-colors tracking-tight select-none">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {step.description}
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

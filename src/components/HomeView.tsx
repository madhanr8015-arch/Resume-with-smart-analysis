import { Sparkles, ArrowRight, ShieldCheck, Clock, Users, Quote } from "lucide-react";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import { Testimonial } from "../types";

interface HomeViewProps {
  onStartClick: () => void;
  onDemoClick: () => void;
  onSelectPlan: (planName: string) => void;
  testimonials: Testimonial[];
}

export default function HomeView({ onStartClick, onDemoClick, onSelectPlan, testimonials }: HomeViewProps) {
  return (
    <div id="home-view" className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden bg-radial from-slate-50 via-white to-white">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Advanced Career Intelligence</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Analyze Your Resume with AI and <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700">Unlock More Job Opportunities</span>
          </h1>

          {/* Subheadline */}
          <p className="text-slate-500 text-base sm:text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Upload your resume and receive instant AI-powered feedback including ATS score, keyword analysis, skill gap detection, resume quality assessment, and personalized improvement suggestions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button
              id="hero-start-btn"
              onClick={onStartClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 text-white font-semibold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Analyze Resume Now</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              id="hero-demo-btn"
              onClick={onDemoClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Try Demo Report</span>
            </button>
          </div>

          {/* Value props badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 pt-10 border-t border-slate-100">
            <div className="flex items-center justify-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-slate-600">100% Secure & Private</span>
            </div>
            <div className="flex items-center justify-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-slate-600">Takes under 15 seconds</span>
            </div>
            <div className="flex items-center justify-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-slate-600">Recruiter approved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Suite */}
      <Features />

      {/* How It Works */}
      <HowItWorks />

      {/* Testimonials */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-xs font-semibold tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              User Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Approved by High-Growth Professionals
            </h2>
            <p className="text-slate-500 text-lg mt-3 max-w-xl mx-auto">
              Read how job seekers transformed their resumes, matched top criteria, and landed interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-slate-50/50 rounded-3xl border border-slate-200 p-8 flex flex-col justify-between relative hover:shadow-lg transition-all"
              >
                <div className="absolute top-6 right-8 text-slate-200">
                  <Quote className="w-10 h-10 stroke-1" />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xxs font-bold rounded-full mb-6">
                    {test.improvement}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed italic mb-8">
                    &ldquo;{test.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-slate-200/55 pt-6">
                  <img
                    src={test.image}
                    alt={test.name}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">{test.name}</h4>
                    <p className="text-xs text-slate-400">
                      {test.role} at <span className="font-semibold text-slate-600">{test.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <Pricing onSelectPlan={onSelectPlan} />

      {/* FAQ */}
      <FAQ />

      {/* Call To Action */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Beat applicant filters today?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
            Upload your PDF resume now to see exactly what recruitment systems detect, identify critical skill gaps, and get professional suggestions.
          </p>
          <div className="mt-8">
            <button
              onClick={onStartClick}
              className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

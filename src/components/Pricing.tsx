import { Check, Sparkles } from "lucide-react";

interface PricingProps {
  onSelectPlan: (plan: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const plans = [
    {
      name: "Free Plan",
      price: "$0",
      description: "Essential insights for occasional job hunters.",
      features: [
        "3 Resume Analyses per Month",
        "Calibrated ATS Match Score",
        "Key Strengths & Weaknesses",
        "Basic Keyword Detection",
        "Standard Processing Time",
      ],
      cta: "Get Started Free",
      popular: false,
      badge: "Starter",
      borderClass: "border-slate-200 hover:border-slate-300",
      bgClass: "bg-white",
      buttonClass: "bg-slate-100 hover:bg-slate-200 text-slate-800",
    },
    {
      name: "Pro Plan",
      price: "$19",
      period: "/month",
      description: "Everything you need to systematically double your interview rate.",
      features: [
        "Unlimited Resume Analyses",
        "Advanced AI Recommendations",
        "Full 'Improve My Resume' Rewriter",
        "Domain-Specific Skill Gap Analysis",
        "Job Matching Compatibility",
        "Before vs After STAR Restyling",
        "Standard Support Response",
      ],
      cta: "Upgrade to Pro",
      popular: true,
      badge: "Most Popular",
      borderClass: "border-blue-500 shadow-xl shadow-blue-100 ring-2 ring-blue-500/10",
      bgClass: "bg-slate-900 text-white relative",
      buttonClass: "bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 text-white",
    },
    {
      name: "Premium Plan",
      price: "$39",
      period: "/month",
      description: "Ultimate career support, from optimization to mock prep.",
      features: [
        "Everything in the Pro Plan",
        "AI Interview Preparation Guide",
        "Custom Tailored Career Roadmap",
        "Priority AI Processing (Ultra Fast)",
        "Dedicated Job Search Strategy Desk",
        "Resume Template Selection",
        "24/7 Priority Email Support",
      ],
      cta: "Go Premium",
      popular: false,
      badge: "Elite Strategy",
      borderClass: "border-slate-200 hover:border-slate-300",
      bgClass: "bg-white",
      buttonClass: "bg-slate-900 hover:bg-slate-800 text-white",
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 text-xs font-semibold tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Predictable Plans for Every Stage
          </h2>
          <p className="text-slate-500 text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Choose the level of AI guidance you need to clean up your application, align your skills, and get hired.
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                plan.bgClass
              } ${plan.borderClass}`}
            >
              {/* Highlight badge for popular/elite */}
              {plan.badge && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
                  <span
                    className={`text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
                        : "bg-slate-100 text-slate-800 border border-slate-200"
                    }`}
                  >
                    {plan.popular && <Sparkles className="w-3 h-3" />}
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Title & Price */}
              <div>
                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
                </div>
                <p className={`text-sm mt-3 ${plan.popular ? "text-slate-300" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1 mt-6 mb-8">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-sm ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                      {plan.period}
                    </span>
                  )}
                </div>

                <hr className={`my-6 ${plan.popular ? "border-slate-800" : "border-slate-100"}`} />

                {/* Features list */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-sm">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        plan.popular ? "bg-blue-500/20 text-blue-400" : "bg-blue-50 text-blue-600"
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={plan.popular ? "text-slate-200" : "text-slate-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA button */}
              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full text-center py-3.5 rounded-2xl font-semibold text-sm transition-all cursor-pointer ${plan.buttonClass}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

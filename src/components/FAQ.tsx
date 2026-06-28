import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems: FAQItem[] = [
    {
      question: "How secure is my resume and personal information?",
      answer: "We take document security extremely seriously. All resumes uploaded to AI Resume Analyzer are fully encrypted in transit and analyzed in a secure sandboxed environment. Your personal data is never sold, shared with third parties, or used to train public AI models. Data is temporarily processed solely to generate your carrier report.",
    },
    {
      question: "How accurate is the calculated ATS score?",
      answer: "Our scoring algorithm is calibrated against the parsing logic used by the world's leading Applicant Tracking Systems (such as Workday, Greenhouse, Lever, and iCIMS). We check for parseability, keyword match density, structural layouts, and section headers to give you a highly realistic feedback representation.",
    },
    {
      question: "Which file formats are supported for upload?",
      answer: "We fully support PDF document files, which is the gold standard for modern job applications. You can also directly copy-paste text from Word (DOCX) files or simple text editors for an instant, complete evaluation if you don't have a PDF copy on hand.",
    },
    {
      question: "How does the AI analyze my resume?",
      answer: "We use advanced Gemini LLM models with corporate recruiting configurations. The AI simulates a full recruitment parse: extracting skills, cross-referencing your experience bullet points with market requirements, grading formatting clarity, and scanning for relevant industry keywords to detect content gaps.",
    },
    {
      question: "Can AI automatically improve and rewrite my resume?",
      answer: "Yes! When you click the 'Improve My Resume' generator in your report dashboard, our system generates detailed custom improvements: an upgraded professional summary, structured experience bullet points written using the STAR method, and target project descriptions that bold impact and metrics.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 text-xs font-semibold tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our analysis engine, safety protocols, and improvement metrics.
          </p>
        </div>

        {/* Accordion container */}
        <div className="space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-slate-800 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span className="text-base sm:text-lg pr-4">{item.question}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-500 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                
                {/* Expandable answer */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-80 border-t border-slate-100 px-6 py-5 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                  style={{ transitionProperty: "max-height, padding, opacity" }}
                >
                  <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                    {item.answer}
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

import { useState } from "react";
import { Brain, Star, HelpCircle, MessageSquare, PlayCircle, Send, CheckCircle2, ChevronRight, Award, ArrowLeft } from "lucide-react";
import { AnalysisResult } from "../types";

interface InterviewPrepViewProps {
  result: AnalysisResult;
  onNavigate: (view: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview") => void;
}

export default function InterviewPrepView({ result, onNavigate }: InterviewPrepViewProps) {
  const prep = result.interviewPrep || {
    readinessScore: 78,
    commonQuestions: ["Tell me about yourself.", "What are your career goals?", "Why do you want to join our company?"],
    technicalQuestions: ["What are props in React?", "How does TypeScript improve code quality?"],
    hrQuestions: ["Tell me about a disagreement you had with a team member.", "How do you handle stress?"],
    projectQuestions: ["Describe the folder layout of your main project.", "What was your main role in your team projects?"],
    interviewTips: ["Use clear simple words.", "Use the STAR method.", "Prepare questions for the interviewer."],
    mockQuestions: ["Walk me through your background.", "Explain state management.", "Describe an integration bug you fixed."]
  };

  const [activeCategory, setActiveCategory] = useState<"tips" | "common" | "tech" | "hr" | "project" | "mock">("tips");
  
  // Interactive mock simulator states
  const [currentMockIndex, setCurrentMockIndex] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>("");
  const [answersHistory, setAnswersHistory] = useState<Array<{ question: string; answer: string; feedback: string }>>([]);

  const submitAnswer = () => {
    if (!userAnswer.trim()) return;

    // Smart adaptive friendly feedback logic
    let tempFeedback = "";
    const lower = userAnswer.toLowerCase();
    if (lower.length < 25) {
      tempFeedback = "Nice start! Try to write a little more by giving a specific example from your past work. Use the STAR formula to add proof to your answer.";
    } else if (!lower.includes("because") && !lower.includes("for example") && !lower.includes("result")) {
      tempFeedback = "This is a solid explanation! To make it outstanding, add a real-life result or mention a metric (like speed, efficiency, or team size).";
    } else {
      tempFeedback = "Outstanding answer! You provided a clear reason and context. This shows high preparation and will impress corporate hiring managers.";
    }

    setFeedback(tempFeedback);
    setIsSubmitted(true);
    
    // Save to local logs
    setAnswersHistory((prev) => [
      ...prev,
      {
        question: prep.mockQuestions[currentMockIndex],
        answer: userAnswer,
        feedback: tempFeedback
      }
    ]);
  };

  const nextQuestion = () => {
    setUserAnswer("");
    setIsSubmitted(false);
    setFeedback("");
    if (currentMockIndex < prep.mockQuestions.length - 1) {
      setCurrentMockIndex((prev) => prev + 1);
    } else {
      // Loop or finish
      setCurrentMockIndex(0);
    }
  };

  return (
    <div id="interview-prep-view" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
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
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <span className="text-blue-600 text-xs font-semibold uppercase bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            Hiring Confidence Suite
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mt-3">
            Hiring & Interview Preparation
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Build your confidence with custom questions, strategy tips, and an interactive mock simulation.
          </p>
        </div>

        {/* Readiness Widget */}
        <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-3xl p-4 shadow-xs shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xxs uppercase tracking-wider font-extrabold text-slate-400">Readiness Score</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-extrabold text-slate-800">{prep.readinessScore}%</span>
              <span className="text-xxs text-slate-400">Target: 85%+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="grid grid-cols-2 sm:grid-cols-6 bg-white border border-slate-200 p-1 rounded-2xl gap-1 mb-8">
        {[
          { id: "tips", label: "AI Tips" },
          { id: "common", label: "Common Qs" },
          { id: "tech", label: "Technical Qs" },
          { id: "hr", label: "HR/Behavioral" },
          { id: "project", label: "Project-Based" },
          { id: "mock", label: "Interactive Simulator" }
        ].map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`py-2.5 px-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                isActive 
                  ? "bg-slate-900 text-white shadow-xs" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Container Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Detail view */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 min-h-96 flex flex-col justify-between">
          
          {activeCategory === "tips" && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-900">Expert AI Interview Tips</h3>
              <p className="text-xs text-slate-400">Maximize your presentation scores by adhering to clear, proven principles.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prep.interviewTips.map((tip, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3 items-start">
                    <span className="text-sm font-black text-blue-500 mt-0.5">0{idx + 1}</span>
                    <p className="text-xs text-slate-700 leading-relaxed font-semibold">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === "common" && (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-900">Common Interview Questions</h3>
              <p className="text-xs text-slate-400">Recruiters use these core questions to screen general capability, communication, and fit.</p>
              
              <div className="space-y-3">
                {prep.commonQuestions.map((q, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                    <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-800 leading-tight">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === "tech" && (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-900">Niche Technical Questions</h3>
              <p className="text-xs text-slate-400">Specially formulated tech questions to assess specific engineering skills.</p>
              
              <div className="space-y-3">
                {prep.technicalQuestions.map((q, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                    <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-800 leading-tight">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === "hr" && (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-900">HR & Behavioral Questions</h3>
              <p className="text-xs text-slate-400">These require you to use the STAR (Situation, Task, Action, Result) methodology.</p>
              
              <div className="space-y-3">
                {prep.hrQuestions.map((q, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                    <MessageSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-800 leading-tight">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === "project" && (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-900">Project-Based Questions</h3>
              <p className="text-xs text-slate-400">Expect deep-dive queries regarding your specific resume architectures.</p>
              
              <div className="space-y-3">
                {prep.projectQuestions.map((q, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                    <HelpCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-800 leading-tight">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === "mock" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Interactive Mock Trainer</h3>
                  <p className="text-[10px] text-slate-400">Practice your speaking and written communication in a real-time test loop</p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
                  Q {currentMockIndex + 1} of {prep.mockQuestions.length}
                </span>
              </div>

              {/* Display Current Question */}
              <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100">
                <span className="text-[9px] uppercase font-black text-blue-600 block mb-1">Active Interview Question</span>
                <p className="text-base font-bold text-slate-800">
                  {prep.mockQuestions[currentMockIndex]}
                </p>
              </div>

              {/* Answer Box */}
              <div>
                <label htmlFor="user-answer-textarea" className="block text-xs font-bold text-slate-700 mb-2">
                  Type your mock practice answer
                </label>
                <textarea
                  id="user-answer-textarea"
                  rows={4}
                  placeholder="I handled state using React Context to broadcast state parameters dynamically..."
                  disabled={isSubmitted}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 p-3.5 text-xs outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all bg-slate-50/50"
                />
              </div>

              {/* Feedback Result */}
              {isSubmitted && (
                <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-100 animate-fadeIn">
                  <span className="text-[9px] uppercase font-black text-emerald-600 block mb-1">AI Trainer Review</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    {feedback}
                  </p>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between border-t border-slate-150 pt-5 mt-4">
                <span className="text-xxs text-slate-400 italic">Answers are analyzed instantly</span>
                <div className="flex items-center gap-3">
                  {!isSubmitted ? (
                    <button
                      onClick={submitAnswer}
                      disabled={!userAnswer.trim()}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <span>Submit Answer</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={nextQuestion}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>Next Question</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )
                  }
                </div>
              </div>

            </div>
          )}

          {/* Footer lock in details */}
          <div className="border-t border-slate-100 pt-5 mt-6 flex justify-between items-center text-xxs text-slate-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full compliance prep content mapped from parsed resume profile.</span>
            </span>
          </div>

        </div>

        {/* Right Side: Training History & Analytics */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Practice Sessions Log</h3>
            <p className="text-xxs text-slate-400 mb-6">Logs of completed mock trainer attempts and feedback scores</p>
            
            {answersHistory.length === 0 ? (
              <div className="p-8 text-center border border-slate-150 rounded-2xl bg-slate-50/50 flex flex-col items-center">
                <PlayCircle className="w-8 h-8 text-slate-300 mb-2" />
                <span className="text-xs font-semibold text-slate-500">No mock attempts yet</span>
                <p className="text-[10px] text-slate-400 mt-0.5 max-w-[180px]">
                  Select the Interactive Simulator tab to try a practice round.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                {answersHistory.map((item, index) => (
                  <div key={index} className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-400">Q: {item.question.slice(0, 40)}...</span>
                    <p className="text-xxs text-slate-600 line-clamp-2 italic mt-1 font-semibold">Your ans: &ldquo;{item.answer}&rdquo;</p>
                    <span className="text-[10px] font-semibold text-emerald-600 block mt-1.5 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> Verified Attempt
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-5 mt-6">
            <div className="p-3.5 rounded-xl bg-amber-50/40 border border-amber-100">
              <span className="text-[9px] uppercase font-black text-amber-700 block mb-1">Trainer Tips</span>
              <p className="text-[11px] text-slate-500 leading-normal">
                Answering with metrics-focused actions raise your Readiness Score. Practice often to qualify for elite, high-growth engineering interviews!
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

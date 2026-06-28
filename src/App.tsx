import { useState } from "react";
import { AlertCircle, Sparkles } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import AnalyzerView from "./components/AnalyzerView";
import DashboardView from "./components/DashboardView";
import ReportView from "./components/ReportView";
import ImprovementView from "./components/ImprovementView";
import JobMatchView from "./components/JobMatchView";
import InterviewPrepView from "./components/InterviewPrepView";
import { AnalysisResult, Testimonial } from "./types";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview">("home");
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzeStep, setAnalyzeStep] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [activeModalPlan, setActiveModalPlan] = useState<string | null>(null);
  const [invalidDocInfo, setInvalidDocInfo] = useState<{ documentType: string; reason: string } | null>(null);

  const stepsList = [
    "Validating document type...",
    "Reading file payload...",
    "Extracting document node tree...",
    "Analyzing skills & keyword densities...",
    "Running ATS score compatibility test...",
    "Formulating bullet rewrites (STAR framework)...",
    "Generating career match recommendations..."
  ];

  // Testimonials matching the guidelines
  const testimonials: Testimonial[] = [
    {
      id: "t1",
      name: "Alex Rivera",
      role: "Frontend Engineer",
      company: "Google",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
      text: "AI Resume Analyzer was a game changer. It flagged that I was missing key GraphQL and testing keywords, and rewrote my bullet points using clear metrics. My interview callback rate went from 10% to over 50% within weeks!",
      improvement: "ATS Match: 65% → 94%"
    },
    {
      id: "t2",
      name: "Priya Sharma",
      role: "Senior Embedded Architect",
      company: "Nvidia",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
      text: "As an Embedded Systems Engineer, general builders didn't understand RTOS, STM32, or SPI keywords. This tool parsed my niche technical skills perfectly and gave me concrete comparisons to restructure my project guides.",
      improvement: "Callbacks: 3x increase"
    },
    {
      id: "t3",
      name: "Marcus Thorne",
      role: "Data Analyst",
      company: "Stripe",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
      text: "My previous resume read like a boring task list. The rewriter converted my experiences to focus heavily on STAR metrics and business impact. Now I confidently stand out in recruiter inbox searches.",
      improvement: "ATS Match: 70% → 96%"
    }
  ];

  // Process actual file or text analyze request
  const handleAnalyze = async (selectedFile: File | null, textContent: string) => {
    setFile(selectedFile);
    setResumeText(textContent);
    setErrorMessage(null);
    setInvalidDocInfo(null);
    setIsAnalyzing(true);
    setAnalyzeStep(0);

    // Dynamic step ticking animation (sped up)
    const interval = setInterval(() => {
      setAnalyzeStep((prev) => {
        if (prev < stepsList.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 400);

    try {
      let payload: any = {
        fileName: selectedFile ? selectedFile.name : "pasted_resume.txt"
      };

      if (selectedFile) {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve, reject) => {
          reader.onload = (event) => {
            const dataUrl = event.target?.result as string;
            const base64 = dataUrl.split(",")[1];
            resolve(base64);
          };
          reader.onerror = (err) => reject(err);
        });
        reader.readAsDataURL(selectedFile);
        const base64String = await base64Promise;
        payload.pdfBase64 = base64String;
      } else {
        payload.resumeText = textContent;
      }

      // Hit server-side analyzer endpoint
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Analysis failed. Please try again or check API key.");
      }

      const data = await response.json();

      // ── Handle validation rejection responses ─────────────────────────────
      if (data.error === true && (data.errorCode === "INVALID_DOCUMENT" || data.errorCode === "INVALID_FILE_TYPE" || data.errorCode === "INVALID_RESUME_CONTENT")) {
        clearInterval(interval);
        setIsAnalyzing(false);
        setInvalidDocInfo({
          documentType: data.documentType || "Unknown",
          reason: data.reason || data.message
        });
        return;
      }

      const result: AnalysisResult = data;

      // Complete immediately (removed long artificial delay)
      setTimeout(() => {
        clearInterval(interval);
        setAnalysisResult(result);
        setIsAnalyzing(false);
        setCurrentView("dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);

    } catch (err: any) {
      clearInterval(interval);
      console.error(err);
      setErrorMessage(err.message || "An error occurred while connecting to the AI analyzer engine.");
      setIsAnalyzing(false);
    }
  };

  // Immediate Demo preview trigger
  const viewDemoReport = async () => {
    setErrorMessage(null);
    setIsAnalyzing(true);
    setAnalyzeStep(0);
    setCurrentView("analyzer");

    const interval = setInterval(() => {
      setAnalyzeStep((prev) => {
        if (prev < stepsList.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 650);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: "Demo_Software_Engineer_Resume.pdf" })
      });
      const result = await response.json();

      setTimeout(() => {
        clearInterval(interval);
        setAnalysisResult(result);
        setIsAnalyzing(false);
        setCurrentView("dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1000);
    } catch (e) {
      clearInterval(interval);
      setIsAnalyzing(false);
      setErrorMessage("Failed to load demo report. Please try standard upload.");
    }
  };

  const handleReset = () => {
    setFile(null);
    setResumeText("");
    setAnalysisResult(null);
    setErrorMessage(null);
    setInvalidDocInfo(null);
    setCurrentView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPlan = (planName: string) => {
    setActiveModalPlan(planName);
  };

  const handleNavigate = (view: any) => {
    setCurrentView(view);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen font-sans selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      
      {/* Header element */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        hasResult={analysisResult !== null}
        onReset={handleReset}
      />

      {/* Main page router body */}
      <main className="flex-1 pt-24 pb-16">
        
        {/* Error Notification banner */}
        {errorMessage && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <div className="p-4.5 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 text-sm flex gap-3 items-start">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Execution Error: </span>
                <span>{errorMessage}</span>
                <button 
                  onClick={() => setErrorMessage(null)} 
                  className="block text-xxs font-black text-rose-900 underline mt-1.5 uppercase tracking-wider"
                >
                  Dismiss error info
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Route views switchboard */}
        {currentView === "home" && (
          <HomeView
            onStartClick={() => setCurrentView("analyzer")}
            onDemoClick={viewDemoReport}
            onSelectPlan={handleSelectPlan}
            testimonials={testimonials}
          />
        )}

        {currentView === "analyzer" && (
          <>
            {/* Invalid Document Error Panel */}
            {invalidDocInfo && !isAnalyzing && (
              <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <div className="bg-white border-2 border-rose-200 rounded-3xl p-8 text-center shadow-xl shadow-rose-50">
                  <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto mb-5">
                    <AlertCircle className="w-8 h-8 text-rose-500" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 mb-2">Invalid Document Detected</h2>
                  <p className="text-sm text-slate-500 mb-4">
                    We detected this file as a <strong className="text-rose-600">{invalidDocInfo.documentType}</strong>, not a resume or CV.
                  </p>
                  <div className="bg-rose-50/60 border border-rose-100 rounded-2xl px-5 py-3.5 mb-6 text-left">
                    <span className="text-xs font-extrabold text-rose-700 uppercase tracking-wider block mb-1">AI Detection Reason</span>
                    <p className="text-xs text-slate-600 leading-relaxed">{invalidDocInfo.reason}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6 text-left">
                    <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider block mb-2">✅ Accepted Documents</span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Resume (PDF)", "CV (PDF)", "Resume (DOCX)", "CV (DOCX)"].map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold">{t}</span>
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider block mt-3 mb-2">❌ Not Accepted</span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Assignments", "Research Papers", "Question Papers", "Hall Tickets", "Marksheets", "Aadhaar/PAN", "Passports", "Bank Statements", "Invoices", "Certificates only", "Project Reports", "Letters", "Notes", "Books", "Blank Pages"].map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 text-xs font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setInvalidDocInfo(null)}
                    className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm transition-all cursor-pointer"
                  >
                    Try Again with a Valid Resume
                  </button>
                </div>
              </div>
            )}
            <AnalyzerView
              onAnalyze={handleAnalyze}
              isAnalyzing={isAnalyzing}
              analyzeStep={analyzeStep}
              stepsList={stepsList}
              onNavigate={handleNavigate}
            />
          </>
        )}

        {currentView === "dashboard" && analysisResult && (
          <DashboardView
            result={analysisResult}
            fileName={file ? file.name : "Extracted Text Mode"}
            onNavigate={handleNavigate}
            onReset={handleReset}
          />
        )}

        {currentView === "report" && analysisResult && (
          <ReportView
            result={analysisResult}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "improver" && analysisResult && (
          <ImprovementView
            result={analysisResult}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "jobs" && analysisResult && (
          <JobMatchView
            result={analysisResult}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "interview" && analysisResult && (
          <InterviewPrepView
            result={analysisResult}
            onNavigate={handleNavigate}
          />
        )}

      </main>

      {/* Modern custom subscription modal (replaces window.alert for sandboxed iframes) */}
      {activeModalPlan && (
        <div 
          id="checkout-modal" 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
          onClick={() => setActiveModalPlan(null)}
        >
          <div 
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 max-w-md w-full shadow-2xl relative animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900">
              Upgrade to {activeModalPlan}
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              You selected the <strong className="text-slate-800">{activeModalPlan}</strong>. This is a demonstration premium subscription and checkout flow.
            </p>
            
            <div className="bg-slate-50 rounded-2xl p-4.5 border border-slate-100 mt-5 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="font-medium">Plan Selected:</span>
                <span className="font-bold text-slate-800">{activeModalPlan}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <span className="text-blue-600 font-bold">Demo Sandbox Mode</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-slate-800 font-bold">
                <span>Price:</span>
                <span>{activeModalPlan === "Free Plan" ? "$0" : activeModalPlan === "Pro Plan" ? "$19/mo" : "$39/mo"}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setActiveModalPlan(null);
                  setCurrentView("analyzer");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full text-center py-3 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs transition-all cursor-pointer shadow-lg shadow-slate-900/10"
              >
                Scan My Resume Now
              </button>
              <button
                onClick={() => setActiveModalPlan(null)}
                className="w-full text-center py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition-all cursor-pointer"
              >
                Dismiss Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Standard brand footer */}
      <Footer />
    </div>
  );
}

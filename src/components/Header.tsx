import { useState, useEffect } from "react";
import { Sparkles, Menu, X, ShieldAlert, CheckCircle2, Lock } from "lucide-react";

interface HeaderProps {
  currentView: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview";
  onNavigate: (view: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview") => void;
  hasResult: boolean;
  onReset: () => void;
}

export default function Header({ currentView, onNavigate, hasResult, onReset }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (view: any) => {
    setMobileMenuOpen(false);
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-150"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-200 transition-transform group-hover:scale-105">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              AI Resume
            </span>
            <span className="text-xl font-light text-slate-500"> Analyzer</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => handleLinkClick("home")}
            className={`text-xs font-bold transition-all cursor-pointer ${
              currentView === "home" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
            }`}
          >
            Home
          </button>
          
          <button
            onClick={() => handleLinkClick("analyzer")}
            className={`text-xs font-bold transition-all cursor-pointer ${
              currentView === "analyzer" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
            }`}
          >
            Compliance Scan
          </button>

          {/* Locked/Unlocked views depending on result availability */}
          {hasResult ? (
            <>
              <button
                onClick={() => handleLinkClick("dashboard")}
                className={`text-xs font-bold transition-all cursor-pointer ${
                  currentView === "dashboard" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                Workspace Hub
              </button>
              <button
                onClick={() => handleLinkClick("report")}
                className={`text-xs font-bold transition-all cursor-pointer ${
                  currentView === "report" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                Report Details
              </button>
              <button
                onClick={() => handleLinkClick("improver")}
                className={`text-xs font-bold transition-all cursor-pointer ${
                  currentView === "improver" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                AI Bullet Rewriter
              </button>
              <button
                onClick={() => handleLinkClick("jobs")}
                className={`text-xs font-bold transition-all cursor-pointer ${
                  currentView === "jobs" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                Job Matches
              </button>
              <button
                onClick={() => handleLinkClick("interview")}
                className={`text-xs font-bold transition-all cursor-pointer ${
                  currentView === "interview" ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                Interview Prep
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4 text-slate-300 select-none">
              <span className="h-4 w-px bg-slate-200" />
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                <Lock className="w-3.5 h-3.5" />
                <span>Reports Locked (Upload Resume first)</span>
              </div>
            </div>
          )}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            id="header-analyze-btn"
            onClick={() => handleLinkClick("analyzer")}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all cursor-pointer"
          >
            Compliance Scan
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-600 hover:text-slate-900 p-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 pt-2 pb-6 flex flex-col gap-4">
          <button
            onClick={() => handleLinkClick("home")}
            className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick("analyzer")}
            className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
          >
            Compliance Scan
          </button>

          {hasResult ? (
            <>
              <button
                onClick={() => handleLinkClick("dashboard")}
                className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
              >
                Workspace Hub
              </button>
              <button
                onClick={() => handleLinkClick("report")}
                className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
              >
                Report Details
              </button>
              <button
                onClick={() => handleLinkClick("improver")}
                className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
              >
                AI Bullet Rewriter
              </button>
              <button
                onClick={() => handleLinkClick("jobs")}
                className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
              >
                Job Matches
              </button>
              <button
                onClick={() => handleLinkClick("interview")}
                className="text-left py-2 text-sm font-bold text-slate-700 hover:text-blue-600"
              >
                Interview Prep
              </button>
            </>
          ) : (
            <div className="py-2 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Reports Locked (Upload Resume first)</span>
            </div>
          )}
          <hr className="border-slate-100" />
          <button
            id="mobile-header-analyze-btn"
            onClick={() => handleLinkClick("analyzer")}
            className="w-full text-center py-3 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-md transition-colors"
          >
            Start Compliance Scan
          </button>
        </div>
      )}
    </header>
  );
}

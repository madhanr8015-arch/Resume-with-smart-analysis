import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { UploadCloud, FileText, Sparkles, ArrowRight, CornerDownRight, Check, AlertCircle, ArrowLeft } from "lucide-react";

interface AnalyzerViewProps {
  onAnalyze: (file: File | null, resumeText: string) => void;
  isAnalyzing: boolean;
  analyzeStep: number;
  stepsList: string[];
  onNavigate: (view: "home" | "analyzer" | "dashboard" | "report" | "improver" | "jobs" | "interview") => void;
}

export default function AnalyzerView({ onAnalyze, isAnalyzing, analyzeStep, stepsList, onNavigate }: AnalyzerViewProps) {
  const [file, setFile] = useState<File | null>(null);
  const [pasteMode, setPasteMode] = useState<boolean>(false);
  const [resumeText, setResumeText] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      const droppedFile = droppedFiles[0];
      const ext = droppedFile.name.split('.').pop()?.toLowerCase();
      if (ext === "pdf" || ext === "docx" || ext === "txt") {
        setFile(droppedFile);
        setPasteMode(false);
      } else {
        setError("We support standard PDF, DOCX, or TXT formats. Alternatively, copy-paste your text.");
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const ext = selectedFile.name.split('.').pop()?.toLowerCase();
      if (ext === "pdf" || ext === "docx" || ext === "txt") {
        setFile(selectedFile);
        setPasteMode(false);
      } else {
        setError("We support standard PDF, DOCX, or TXT formats. Alternatively, copy-paste your text.");
      }
    }
  };

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setResumeText(e.target.value);
    if (file) setFile(null);
  };

  const clearSelection = () => {
    setFile(null);
    setResumeText("");
    setError(null);
  };

  const submit = () => {
    if (!file && !resumeText.trim()) {
      setError("Please upload a resume file or paste your plain text description first.");
      return;
    }
    setError(null);
    onAnalyze(file, resumeText);
  };

  return (
    <div id="analyzer-view" className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Top Exit Button */}
      {!isAnalyzing && (
        <div className="mb-6 flex justify-start">
          <button
            onClick={() => onNavigate("home")}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 font-bold text-xs transition-all cursor-pointer shadow-xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Exit & Return Home</span>
          </button>
        </div>
      )}

      <div className="text-center mb-10">
        <span className="text-blue-600 text-xs font-semibold bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full uppercase tracking-wider">
          Security Checked Scan
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
          Resume Analysis Workspace
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
          Upload your resume below to initiate your real-time AI compliance scan. All files are encrypted and processed securely.
        </p>
      </div>

      {isAnalyzing ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center shadow-xl shadow-slate-100/50 flex flex-col items-center">
          <div className="relative w-20 h-20 mb-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-blue-50 animate-ping" />
            <div className="absolute inset-2 rounded-full border-4 border-indigo-100 animate-pulse" />
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg animate-spin">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900">Scanning & Mapping Resume...</h3>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
            Powered by secure Gemini intelligence
          </p>

          <div className="w-full max-w-md bg-slate-100 h-2.5 rounded-full mt-8 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-700"
              style={{ width: `${((analyzeStep + 1) / stepsList.length) * 100}%` }}
            />
          </div>

          <div className="mt-8 space-y-3.5 w-full max-w-md text-left">
            {stepsList.map((step, idx) => {
              const isCurrent = idx === analyzeStep;
              const isDone = idx < analyzeStep;
              return (
                <div 
                  key={idx}
                  className={`flex items-start gap-3 text-sm transition-opacity duration-300 ${
                    isCurrent ? "text-slate-900 font-semibold" : isDone ? "text-emerald-600" : "text-slate-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <CornerDownRight className={`w-4 h-4 ${isCurrent ? "text-blue-600" : "text-slate-300"}`} />
                    )}
                  </div>
                  <span>{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Tab Selector */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => { setPasteMode(false); setError(null); }}
              className={`pb-4 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                !pasteMode 
                  ? "border-blue-600 text-blue-600" 
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              Upload Document File
            </button>
            <button
              onClick={() => { setPasteMode(true); setError(null); }}
              className={`pb-4 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                pasteMode 
                  ? "border-blue-600 text-blue-600" 
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              Paste Plain Text
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 text-sm flex gap-3 items-start">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Area body */}
          {!pasteMode ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-10 text-center cursor-pointer transition-all flex flex-col items-center gap-4 ${
                isDragging 
                  ? "border-blue-500 bg-blue-50/20 shadow-inner" 
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.docx,.txt"
                className="hidden"
              />
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 transition-transform hover:scale-105">
                <UploadCloud className="w-7 h-7 text-blue-500" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-800">
                  {file ? file.name : "Drag & drop your resume here"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Supports PDF, Word (DOCX) or Text (TXT) files up to 10MB
                </p>
              </div>
              {file && (
                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3.5 py-1.5 rounded-xl border border-emerald-100 mt-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>File Selected ({(file.size / 1024).toFixed(1)} KB)</span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-6">
              <label htmlFor="resume-text-input" className="block text-sm font-semibold text-slate-700 mb-2">
                Paste your resume plain text contents
              </label>
              <textarea
                id="resume-text-input"
                rows={10}
                placeholder="Example: JOHN DOE - SOFTWARE DEVELOPER&#10;Experience: Senior developer at Company ABC...&#10;Skills: React, JavaScript, Node.js..."
                value={resumeText}
                onChange={handleTextChange}
                className="w-full rounded-2xl border border-slate-200 p-4 text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-slate-50/30"
              />
            </div>
          )}

          {/* Quick Actions / Reset and Analyze buttons */}
          {(file || resumeText.trim()) && (
            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <button
                onClick={clearSelection}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-200/50 cursor-pointer"
              >
                Clear Selection
              </button>
              <span className="text-xs text-slate-400 italic font-medium">
                Ready to analyze via career models
              </span>
            </div>
          )}

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => onNavigate("home")}
              className="px-6 py-4 rounded-2xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-600 font-semibold text-sm transition-all cursor-pointer"
            >
              Cancel & Exit
            </button>
            <button
              onClick={submit}
              className="px-8 py-4 rounded-2xl bg-slate-900 text-white font-semibold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <span>Start Compliance Scan</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

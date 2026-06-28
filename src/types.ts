export interface Recommendation {
  suggestion: string;
  priority: "High" | "Medium" | "Low";
  impact: "High" | "Medium" | "Low";
}

export interface JobMatch {
  role: string;
  matchPercentage: number;
  requiredSkills: string[];
  missingSkills: string[];
  estimatedSalary: string;
  growthPotential: string;
}

export interface ImprovedResume {
  originalSummary: string;
  improvedSummary: string;
  originalExperience: string;
  improvedExperience: string;
  improvedSkills: string[];
  improvedProjects: string;
}

export interface InterviewPrep {
  readinessScore: number;
  commonQuestions: string[];
  technicalQuestions: string[];
  hrQuestions: string[];
  projectQuestions: string[];
  interviewTips: string[];
  mockQuestions: string[];
}

export interface AnalysisResult {
  atsScore: number;
  resumeQuality: number; // Overall resume score
  resumeRank: "Beginner" | "Average" | "Good" | "Strong" | "Excellent";
  resumeSummary: string;
  readabilityScore: number;
  professionalismScore: number;
  skillsDetected: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  keywordMatch: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  jobMatches: JobMatch[];
  recommendations: Recommendation[];
  improvedResume: ImprovedResume;
  interviewPrep: InterviewPrep;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  text: string;
  improvement: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

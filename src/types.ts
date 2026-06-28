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

export interface ProjectsAnalysis {
  score: number;
  feedback: string;
}

export interface ExperienceAnalysis {
  score: number;
  feedback: string;
}

export interface EducationAnalysis {
  score: number;
  feedback: string;
}

export interface CertificationAnalysis {
  score: number;
  feedback: string;
}

export interface ResumeSections {
  contact: string;
  summary: string;
  education: string;
  experience: string;
  projects: string;
  skills: string;
  certifications: string;
  achievements: string;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
}

export interface FinalVerdict {
  status: "Excellent" | "Good" | "Average" | "Poor";
  summary: string;
}

export interface AnalysisResult {
  // Core ATS Scores (new schema)
  overallATSScore: number;
  resumeMatch: number;
  keywordScore: number;
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  formattingScore: number;
  grammarScore: number;

  // Legacy fields (kept for backward compat with existing views)
  atsScore: number;
  resumeQuality: number;
  resumeRank: "Beginner" | "Average" | "Good" | "Strong" | "Excellent";
  resumeSummary: string;
  readabilityScore: number;
  professionalismScore: number;
  keywordMatch: number;

  // Skills
  skillsDetected: string[];   // alias for technicalSkills
  technicalSkills: string[];
  softSkills: string[];
  recommendedSkills: string[];
  missingSkills: string[];

  // Keywords
  matchedKeywords: string[];
  missingKeywords: string[];

  // Strengths / Weaknesses
  strengths: string[];
  weaknesses: string[];

  // Detailed analysis panels
  projectsAnalysis: ProjectsAnalysis;
  experienceAnalysis: ExperienceAnalysis;
  educationAnalysis: EducationAnalysis;
  certificationAnalysis: CertificationAnalysis;

  // Resume section health
  resumeSections: ResumeSections;

  // Issues
  grammarIssues: string[];
  formattingIssues: string[];

  // Action verbs
  actionVerbsUsed: string[];
  missingActionVerbs: string[];

  // Suggestions, roadmap & verdict
  improvementSuggestions: string[];
  roadmap: RoadmapStep[];
  finalVerdict: FinalVerdict;

  // Legacy views data (kept intact)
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

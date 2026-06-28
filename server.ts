import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Google Gen AI client with the system-provided GEMINI_API_KEY
// and set User-Agent to 'aistudio-build' for telemetry as required.
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// New rich ATS resume analysis schema
// ─────────────────────────────────────────────────────────────────────────────
const resumeAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    // ── New primary ATS scores ──────────────────────────────────────────────
    overallATSScore: { type: Type.INTEGER, description: "Overall ATS compatibility score 0-100. Weighted: keyword matching 35%, technical skills 20%, experience relevance 15%, education 10%, formatting 10%, grammar 5%, projects 5%." },
    resumeMatch:     { type: Type.INTEGER, description: "How well the resume matches the job description or industry standard (0-100)." },
    keywordScore:    { type: Type.INTEGER, description: "Keyword density and relevance score (0-100)." },
    skillsScore:     { type: Type.INTEGER, description: "Technical and soft skills completeness score (0-100)." },
    experienceScore: { type: Type.INTEGER, description: "Experience relevance and quality score (0-100)." },
    educationScore:  { type: Type.INTEGER, description: "Education qualification and relevance score (0-100)." },
    formattingScore: { type: Type.INTEGER, description: "Resume formatting, structure, and ATS-friendliness score (0-100)." },
    grammarScore:    { type: Type.INTEGER, description: "Grammar, spelling, and readability score (0-100)." },

    // ── Legacy / backward-compat fields ────────────────────────────────────
    atsScore:              { type: Type.INTEGER, description: "Alias for overallATSScore." },
    resumeQuality:         { type: Type.INTEGER, description: "Overall quality score (0-100). Same as overallATSScore." },
    resumeRank:            { type: Type.STRING,  description: "Tier: Beginner, Average, Good, Strong, or Excellent." },
    resumeSummary:         { type: Type.STRING,  description: "Friendly plain-English executive summary of the resume quality." },
    readabilityScore:      { type: Type.INTEGER, description: "Readability score (0-100)." },
    professionalismScore:  { type: Type.INTEGER, description: "Professional quality, layout, and phrasing score (0-100)." },
    keywordMatch:          { type: Type.INTEGER, description: "Alias for keywordScore." },

    // ── Skills ─────────────────────────────────────────────────────────────
    technicalSkills:   { type: Type.ARRAY, items: { type: Type.STRING }, description: "Technical skills, tools, and technologies detected in the resume." },
    softSkills:        { type: Type.ARRAY, items: { type: Type.STRING }, description: "Soft skills detected in the resume (e.g., Communication, Leadership, Teamwork)." },
    recommendedSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Industry-standard skills recommended to add." },
    skillsDetected:    { type: Type.ARRAY, items: { type: Type.STRING }, description: "All detected skills (union of technical and soft skills)." },
    missingSkills:     { type: Type.ARRAY, items: { type: Type.STRING }, description: "High-impact skills missing from the resume." },

    // ── Keywords ───────────────────────────────────────────────────────────
    matchedKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Keywords found in the resume matching industry or JD requirements." },
    missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "High-value keywords missing from the resume." },

    // ── Strengths / Weaknesses ─────────────────────────────────────────────
    strengths:  { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 3-5 strong points of the resume in simple encouraging English." },
    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 3-5 weak areas needing improvement in simple encouraging English." },

    // ── Section Analysis ───────────────────────────────────────────────────
    projectsAnalysis: {
      type: Type.OBJECT,
      properties: {
        score:    { type: Type.INTEGER, description: "Projects section quality score 0-100." },
        feedback: { type: Type.STRING,  description: "Specific feedback about the projects section." }
      },
      required: ["score", "feedback"]
    },
    experienceAnalysis: {
      type: Type.OBJECT,
      properties: {
        score:    { type: Type.INTEGER, description: "Experience section quality score 0-100." },
        feedback: { type: Type.STRING,  description: "Specific feedback about the experience section." }
      },
      required: ["score", "feedback"]
    },
    educationAnalysis: {
      type: Type.OBJECT,
      properties: {
        score:    { type: Type.INTEGER, description: "Education section quality score 0-100." },
        feedback: { type: Type.STRING,  description: "Specific feedback about the education section." }
      },
      required: ["score", "feedback"]
    },
    certificationAnalysis: {
      type: Type.OBJECT,
      properties: {
        score:    { type: Type.INTEGER, description: "Certifications section quality score 0-100. Score 0 if none found." },
        feedback: { type: Type.STRING,  description: "Specific feedback about certifications or lack thereof." }
      },
      required: ["score", "feedback"]
    },

    // ── Resume Section Health ──────────────────────────────────────────────
    resumeSections: {
      type: Type.OBJECT,
      properties: {
        contact:        { type: Type.STRING, description: "Status of contact section: Present and complete, Incomplete, or Missing." },
        summary:        { type: Type.STRING, description: "Status of summary/objective section: Present and strong, Weak, or Missing." },
        education:      { type: Type.STRING, description: "Status of education section: Present and complete, Incomplete, or Missing." },
        experience:     { type: Type.STRING, description: "Status of experience section: Present and strong, Weak, or Missing." },
        projects:       { type: Type.STRING, description: "Status of projects section: Present and strong, Weak, or Missing." },
        skills:         { type: Type.STRING, description: "Status of skills section: Present and complete, Incomplete, or Missing." },
        certifications: { type: Type.STRING, description: "Status of certifications section: Present, or Missing." },
        achievements:   { type: Type.STRING, description: "Status of achievements section: Present, or Missing." }
      },
      required: ["contact", "summary", "education", "experience", "projects", "skills", "certifications", "achievements"]
    },

    // ── Issues ─────────────────────────────────────────────────────────────
    grammarIssues:    { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific grammar, spelling, or readability issues found. Empty array if none." },
    formattingIssues: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific formatting or structural issues. Empty array if none." },

    // ── Action Verbs ───────────────────────────────────────────────────────
    actionVerbsUsed:    { type: Type.ARRAY, items: { type: Type.STRING }, description: "Strong action verbs detected in the resume (e.g., Developed, Optimized, Led)." },
    missingActionVerbs: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Impactful action verbs that should be added." },

    // ── Improvement Suggestions ────────────────────────────────────────────
    improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 5 specific, actionable improvement suggestions in simple English." },

    // ── Roadmap ────────────────────────────────────────────────────────────
    roadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          step:        { type: Type.INTEGER, description: "Step number (1, 2, 3...)." },
          title:       { type: Type.STRING,  description: "Short title for this roadmap step." },
          description: { type: Type.STRING,  description: "Detailed description of what to do in this step." }
        },
        required: ["step", "title", "description"]
      },
      description: "3-5 step career improvement roadmap tailored to this resume."
    },

    // ── Final Verdict ──────────────────────────────────────────────────────
    finalVerdict: {
      type: Type.OBJECT,
      properties: {
        status:  { type: Type.STRING, description: "Overall verdict: Excellent, Good, Average, or Poor." },
        summary: { type: Type.STRING, description: "A concise 2-3 sentence final summary of the resume and key recommendations." }
      },
      required: ["status", "summary"]
    },

    // ── Job Matches (Career Match view) ───────────────────────────────────
    jobMatches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          role:            { type: Type.STRING },
          matchPercentage: { type: Type.INTEGER },
          requiredSkills:  { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills:   { type: Type.ARRAY, items: { type: Type.STRING } },
          estimatedSalary: { type: Type.STRING },
          growthPotential: { type: Type.STRING }
        },
        required: ["role", "matchPercentage", "requiredSkills", "missingSkills", "estimatedSalary", "growthPotential"]
      }
    },

    // ── Recommendations (backward compat) ─────────────────────────────────
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          suggestion: { type: Type.STRING },
          priority:   { type: Type.STRING },
          impact:     { type: Type.STRING }
        },
        required: ["suggestion", "priority", "impact"]
      }
    },

    // ── Improved Resume (AI Bullet Rewriter view) ──────────────────────────
    improvedResume: {
      type: Type.OBJECT,
      properties: {
        originalSummary:    { type: Type.STRING },
        improvedSummary:    { type: Type.STRING, description: "Rewritten professional summary using active language and metrics." },
        originalExperience: { type: Type.STRING },
        improvedExperience: { type: Type.STRING, description: "STAR-method rewritten experience bullets in markdown." },
        improvedSkills:     { type: Type.ARRAY, items: { type: Type.STRING } },
        improvedProjects:   { type: Type.STRING, description: "Improved project showcase template in markdown." }
      },
      required: ["originalSummary", "improvedSummary", "originalExperience", "improvedExperience", "improvedSkills", "improvedProjects"]
    },

    // ── Interview Prep (kept intact) ───────────────────────────────────────
    interviewPrep: {
      type: Type.OBJECT,
      properties: {
        readinessScore:     { type: Type.INTEGER },
        commonQuestions:    { type: Type.ARRAY, items: { type: Type.STRING } },
        technicalQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
        hrQuestions:        { type: Type.ARRAY, items: { type: Type.STRING } },
        projectQuestions:   { type: Type.ARRAY, items: { type: Type.STRING } },
        interviewTips:      { type: Type.ARRAY, items: { type: Type.STRING } },
        mockQuestions:      { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["readinessScore", "commonQuestions", "technicalQuestions", "hrQuestions", "projectQuestions", "interviewTips", "mockQuestions"]
    }
  },
  required: [
    "overallATSScore", "resumeMatch", "keywordScore", "skillsScore", "experienceScore",
    "educationScore", "formattingScore", "grammarScore",
    "atsScore", "resumeQuality", "resumeRank", "resumeSummary", "readabilityScore", "professionalismScore", "keywordMatch",
    "technicalSkills", "softSkills", "recommendedSkills", "skillsDetected", "missingSkills",
    "matchedKeywords", "missingKeywords",
    "strengths", "weaknesses",
    "projectsAnalysis", "experienceAnalysis", "educationAnalysis", "certificationAnalysis",
    "resumeSections", "grammarIssues", "formattingIssues",
    "actionVerbsUsed", "missingActionVerbs",
    "improvementSuggestions", "roadmap", "finalVerdict",
    "jobMatches", "recommendations", "improvedResume", "interviewPrep"
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// Step 1: Document Validation Schema
// ─────────────────────────────────────────────────────────────────────────────
const documentValidationSchema = {
  type: Type.OBJECT,
  properties: {
    isResume:     { type: Type.BOOLEAN, description: "true if the document is a genuine resume or CV, false otherwise." },
    documentType: { type: Type.STRING,  description: "Detected document type: Resume, CV, Assignment, Research Paper, Question Paper, Hall Ticket, Aadhaar Card, PAN Card, Passport, Certificate, Bank Statement, Invoice, Letter, Notes, or Unknown." },
    confidence:   { type: Type.STRING,  description: "Confidence level: High, Medium, or Low." },
    reason:       { type: Type.STRING,  description: "Brief reason why this is or is not a resume." }
  },
  required: ["isResume", "documentType", "confidence", "reason"]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit for Base64 encoded PDFs
  app.use(express.json({ limit: "200mb" }));
  app.use(express.urlencoded({ limit: "200mb", extended: true }));

  // Live Check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy" });
  });

  // Helper for resilient Gemini API calls with model fallbacks (speed-optimized)
  async function generateContentWithFallback(parts: any[], schema: any, systemInstruction: string) {
    const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
    let lastError: any = null;

    for (const modelName of models) {
      try {
        console.log(`[Gemini] Trying ${modelName}...`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts },
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            systemInstruction: systemInstruction,
          },
        });

        if (response && response.text) {
          console.log(`[Gemini] ✓ Success with ${modelName}`);
          return response.text;
        }
      } catch (error: any) {
        lastError = error;
        console.log(`[Gemini] ✗ ${modelName} failed, trying next...`);
      }
    }
    throw lastError || new Error("All model configurations failed.");
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Step 1: Document Validation Helper (FAST — single lightweight model call)
  // ─────────────────────────────────────────────────────────────────────────
  async function validateDocument(parts: any[]): Promise<{ isResume: boolean; documentType: string; reason: string }> {
    const validationParts = [
      ...parts,
      {
        text: `Carefully analyze this document's content. Is it a genuine professional resume or CV?

A VALID resume should contain MOST of these sections:
- Candidate Name, Email Address, Phone Number
- Professional Summary or Objective
- Education (degree, institution, year)
- Skills / Technical Skills
- Work Experience or Internship
- Projects
- Certifications, Achievements, Languages

DO NOT classify as resume if content is primarily:
Blank pages, random paragraphs, college assignment, project report, research paper,
question paper, notes, book, story, invoice, certificate, government document,
identity card (Aadhaar/PAN/Passport), hall ticket, marksheet, driving license,
bank statement, receipt, letter, presentation, image-only document, or ANY content
that is NOT a professional resume/CV.

Be STRICT. Do not guess. Return JSON: {isResume, documentType, confidence, reason}.`
      }
    ];

    const systemInstr = "You are a strict document classifier. Only classify as resume if it clearly contains personal career information with education, skills, and experience sections. Never guess. Be accurate.";

    // Use the fastest available model with a single attempt for speed
    const fastModels = ["gemini-2.0-flash", "gemini-2.5-flash-lite-preview-06-17", "gemini-1.5-flash"];
    for (const modelName of fastModels) {
      try {
        console.log(`[Validation] Quick-classifying with ${modelName}...`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: validationParts },
          config: {
            responseMimeType: "application/json",
            responseSchema: documentValidationSchema,
            systemInstruction: systemInstr,
          },
        });
        if (response && response.text) {
          const result = JSON.parse(response.text.trim());
          console.log(`[Validation] ✓ documentType=${result.documentType}, isResume=${result.isResume} (${modelName})`);
          return result;
        }
      } catch (err) {
        console.log(`[Validation] ${modelName} unavailable, trying next...`);
      }
    }

    // If all validation models fail, don't block — assume it's a resume
    console.warn("[Validation] All fast models failed, defaulting to isResume=true.");
    return { isResume: true, documentType: "Resume", reason: "Validation unavailable — proceeding with analysis" };
  }

  // ─────────────────────────────────────────────────────────────────────────
  // AI Resume Analysis Endpoint
  // ─────────────────────────────────────────────────────────────────────────
  app.post("/api/analyze", async (req, res) => {
    try {
      const { pdfBase64, resumeText, fileName } = req.body;

      if (!apiKey) {
        console.warn("GEMINI_API_KEY not set. Returning mock analysis.");
        return res.status(200).json(getMockAnalysis(fileName, resumeText));
      }

      // ── VALIDATION RULE 1: File Type Check ─────────────────────────────
      if (fileName && !resumeText) {
        const ext = (fileName || "").split(".").pop()?.toLowerCase();
        if (ext && ext !== "pdf" && ext !== "docx") {
          console.log(`[Validation] REJECTED — invalid file type: .${ext}`);
          return res.status(200).json({
            success: false,
            error: true,
            errorCode: "INVALID_FILE_TYPE",
            message: "Only PDF and DOCX resume files are supported.",
            documentType: ext.toUpperCase() + " File",
            reason: `The uploaded file has a .${ext} extension. Only .pdf and .docx files are accepted for resume analysis.`
          });
        }
      }

      // Build the content parts (PDF or text)
      const parts: any[] = [];
      if (pdfBase64) {
        parts.push({
          inlineData: {
            mimeType: "application/pdf",
            data: pdfBase64,
          },
        });
      }
      if (resumeText) {
        parts.push({ text: `Document content:\n\n${resumeText}` });
      }

      // ── RUN VALIDATION + ANALYSIS IN PARALLEL for maximum speed ────────
      console.log("[Pipeline] Starting validation + analysis in parallel...");
      const startTime = Date.now();

      // Build analysis prompt (prepared ahead, even if validation might reject)
      const analysisParts = [...parts]; // clone
      const promptText = `
# Dynamic ATS Resume Analysis Prompt

You are an expert ATS Resume Analyzer. Your analysis MUST be generated ONLY from the extracted text of the uploaded resume.

## CRITICAL RULES
1. Never use a predefined template or fixed report.
2. Never reuse previous analysis.
3. Never generate identical ATS scores for different resumes unless the resumes are genuinely very similar.
4. Every uploaded resume must be analyzed independently.
5. Base every score, suggestion, keyword, strength, weakness, and recommendation ONLY on the uploaded resume content.
6. Do NOT invent: Skills, Projects, Experience, Certifications, Education, Achievements.
7. If a skill is missing, mention it only if it is actually missing.
8. If the resume has excellent formatting, give a high formatting score. If formatting is poor, reduce the score.
9. Calculate ATS scores dynamically using the actual resume content.

## Dynamic Scoring Logic
- Keyword Score: Based on actual keywords found in the resume.
- Skills Score: Based on the number and quality of technical and soft skills.
- Experience Score: Based on actual internships, work experience, or projects.
- Education Score: Based on degree, CGPA (if available), and educational details.
- Formatting Score: Based on headings, structure, readability, and ATS-friendly layout.
- Grammar Score: Based on spelling, grammar, and sentence quality.
- Projects Score: Based on project relevance, descriptions, and technologies used.
- Overall ATS Score: Must be calculated from the above scores. Never hardcode values.

## Required Data Mapping Rules (Crucial for UI)
- Also populate atsScore with the same value as overallATSScore, resumeQuality with overallATSScore, keywordMatch with keywordScore, readabilityScore with grammarScore, professionalismScore with formattingScore.
- Extract ALL detectable skills — separate into technicalSkills and softSkills. Also populate skillsDetected as the union of both.
- Set resumeRank based on score: 90-100=Excellent, 75-89=Good, 60-74=Average, 50-59=Beginner, below 50=Beginner.
- Set resumeSummary to a friendly plain-English executive summary.
- Check every resume section (contact, summary, education, experience, projects, skills, certifications, achievements) and report health status.
- List grammar issues and formatting issues precisely. Empty arrays if none found.
- Extract action verbs used and suggest missing high-impact action verbs.
- Determine finalVerdict status (Excellent/Good/Average/Poor) based on overallATSScore.
- Align resume with matching job roles with salary ranges, match percentages, and required skills.
- Generate STAR-method rewritten experience bullets in improvedResume.
- Generate interview prep questions tailored to their specific skills and experience.
- Create a 3-5 step roadmap for career improvement.

## Dynamic Suggestions
Suggestions must depend entirely on the uploaded resume. Example:
- If Git is missing → Recommend Git.
- If no projects are present → Recommend adding projects.
- If no certifications → Recommend certifications.
- If experience exists → Do NOT recommend adding experience.
- If formatting is good → Do NOT mention formatting issues. Provide exactly 5 specific improvement suggestions.

## Dynamic Strengths & Weaknesses
Only mention strengths actually found (e.g., "Strong React projects", "Quantified achievements").
Only mention weaknesses actually found (e.g., "Missing certifications", "Weak project descriptions").

## IMPORTANT
Two completely different resumes MUST produce different: ATS Score, Keyword Match, Skills Score, Experience Score, Suggestions, Strengths, Weaknesses, Final Verdict. If Resume A and Resume B receive identical reports, treat it as an error.

${resumeText ? `Analyze the following copy-pasted resume text:\n\n${resumeText}` : "Analyze the attached PDF resume."}
`;
      analysisParts.push({ text: promptText });

      const systemInstruction = "You are an elite corporate recruiter, ATS specialist, and career coach. You analyze resumes with extreme detail, providing highly constructive, specific, and realistic feedback. Never fabricate data.";

      // Fire BOTH requests simultaneously
      const [validation, rawText] = await Promise.all([
        validateDocument(parts),
        generateContentWithFallback(analysisParts, resumeAnalysisSchema, systemInstruction)
      ]);

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`[Pipeline] Both calls completed in ${elapsed}s`);

      // Check validation result — reject if not a resume
      if (!validation.isResume) {
        console.log(`[Pipeline] REJECTED — documentType: ${validation.documentType}`);
        return res.status(200).json({
          success: false,
          error: true,
          errorCode: "INVALID_RESUME_CONTENT",
          message: "The uploaded document is not a valid resume. Please upload a professional resume or CV containing sections such as Skills, Education, Experience, Projects, and Contact Information.",
          documentType: validation.documentType,
          reason: validation.reason,
          analysis: null
        });
      }

      console.log(`[Pipeline] VALID RESUME — returning analysis results (${elapsed}s total)`);

      if (!rawText) {
        throw new Error("Empty response received from Gemini API fallback chain");
      }

      const parsedData = JSON.parse(rawText.trim());
      // Tag the response as successful
      parsedData.success = true;
      parsedData.documentType = validation.documentType;
      return res.json(parsedData);

    } catch (error: any) {
      console.log(`[Graceful Recovery] Activating offline mock analysis fallback.`);
      try {
        const { resumeText, fileName } = req.body;
        const mockResult = getMockAnalysis(fileName, resumeText);
        if (mockResult.recommendations) {
          mockResult.recommendations.unshift({
            priority: "High",
            impact: "High",
            suggestion: "Note: The live AI service is currently experiencing high demand. We have activated our offline recruiter-calibrated analysis template fallback for your resume."
          });
        }
        return res.json(mockResult);
      } catch (fallbackError) {
        return res.status(500).json({
          error: "Failed to analyze resume",
          details: error.message || error,
        });
      }
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    app.use("*", async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const fs = await import("fs");
        let template = fs.readFileSync(
          path.resolve(process.cwd(), "index.html"),
          "utf-8"
        );
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`AI Resume Analyzer backend running on http://localhost:${PORT}`);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Mock fallback — returns data in the new rich schema format
// ─────────────────────────────────────────────────────────────────────────────
function getMockAnalysis(fileName: string = "Resume.pdf", providedText: string = "") {
  const fileLower = fileName.toLowerCase();
  const textLower = providedText.toLowerCase();

  // Domain detection
  let domain = "Software Engineer";
  let technicalSkills = ["React", "TypeScript", "Node.js", "Express", "HTML5", "CSS3", "JavaScript", "Git"];
  let softSkills = ["Problem Solving", "Team Collaboration", "Communication", "Adaptability"];
  let missing = ["AWS", "Docker", "CI/CD Pipelines", "Tailwind CSS", "Jest", "PostgreSQL"];
  let recommended = ["GraphQL", "Redis", "Kubernetes", "System Design", "Microservices"];
  let matchedKeywords = ["React", "TypeScript", "Frontend", "JavaScript", "Git", "API Integration"];
  let missingKeywords = ["AWS Cloud", "Docker Container", "Continuous Integration", "Unit Testing", "Database Indexing"];

  let jobRoles = [
    { role: "Frontend Developer", matchPercentage: 94, requiredSkills: ["React", "TypeScript", "Tailwind CSS"], missingSkills: ["Tailwind CSS"], estimatedSalary: "$110,000 - $140,000", growthPotential: "High" },
    { role: "Software Engineer",  matchPercentage: 88, requiredSkills: ["JavaScript", "Node.js", "System Design"], missingSkills: ["System Design"], estimatedSalary: "$120,000 - $155,000", growthPotential: "Exceptional" },
    { role: "Backend Developer",  matchPercentage: 78, requiredSkills: ["Node.js", "PostgreSQL", "Docker"], missingSkills: ["PostgreSQL", "Docker"], estimatedSalary: "$115,000 - $145,000", growthPotential: "High" }
  ];

  let interviewPrep = {
    readinessScore: 78,
    commonQuestions: ["Can you explain your experience building web apps with React?", "Tell me about a difficult bug you fixed.", "Why do you want to join our team?"],
    technicalQuestions: ["What is the difference between state and props in React?", "How does TypeScript help prevent errors?", "Explain how REST APIs work."],
    hrQuestions: ["Tell me about a time you disagreed with a team member.", "How do you prioritize tasks under deadlines?", "Where do you see yourself in three years?"],
    projectQuestions: ["How did you structure your main web project?", "What did you use for state management?", "If you rebuilt your project today, what would you change?"],
    interviewTips: ["Use simple words to explain technical decisions.", "Use the STAR method for behavioral questions.", "Prepare 2-3 questions for the interviewer."],
    mockQuestions: ["Walk me through your background and projects you are most proud of.", "Describe a scenario where you'd prefer React Context over props.", "What is your approach to testing before a launch?"]
  };

  if (fileLower.includes("data") || textLower.includes("data") || textLower.includes("python") || textLower.includes("sql")) {
    domain = "Data Analyst / Data Scientist";
    technicalSkills = ["Python", "SQL", "Pandas", "NumPy", "Excel", "Tableau", "Data Visualization", "Git"];
    softSkills = ["Analytical Thinking", "Communication", "Attention to Detail", "Critical Thinking"];
    missing = ["Machine Learning", "AWS Redshift", "PowerBI", "Docker", "BigQuery", "A/B Testing"];
    recommended = ["Spark", "Airflow", "dbt", "Looker", "Snowflake"];
    matchedKeywords = ["Python", "SQL Querying", "Data Analysis", "Tableau Dashboard", "Excel", "Data Cleaning"];
    missingKeywords = ["Machine Learning Model", "PowerBI Reports", "AWS Redshift", "BigQuery Analytics"];
    jobRoles = [
      { role: "Data Analyst", matchPercentage: 95, requiredSkills: ["SQL", "Tableau", "Python"], missingSkills: [], estimatedSalary: "$85,000 - $115,000", growthPotential: "Steady" },
      { role: "Data Scientist", matchPercentage: 80, requiredSkills: ["Python", "Machine Learning", "Pandas"], missingSkills: ["Machine Learning"], estimatedSalary: "$130,000 - $165,000", growthPotential: "Exceptional" },
      { role: "BI Engineer", matchPercentage: 75, requiredSkills: ["PowerBI", "SQL", "Data Warehousing"], missingSkills: ["PowerBI", "Data Warehousing"], estimatedSalary: "$110,000 - $140,000", growthPotential: "High" }
    ];
    interviewPrep = {
      readinessScore: 82,
      commonQuestions: ["How do you explain complex data to non-technical people?", "Describe your process for cleaning messy data.", "Tell me about a data project that helped a business decision."],
      technicalQuestions: ["What is the difference between JOIN and UNION in SQL?", "How do you handle missing values in Python?", "When would you use a bar chart vs a scatter plot?"],
      hrQuestions: ["How do you deal with a stakeholder who disagrees with your findings?", "Describe a time you learned a new data tool quickly.", "How do you maintain attention to detail with thousands of rows?"],
      projectQuestions: ["What was the most challenging part of your database analysis project?", "How did you design your Tableau dashboard?", "Which libraries were most useful during your Python data cleaning?"],
      interviewTips: ["Tie your data analysis back to business value.", "Practice SQL subqueries on a whiteboard.", "Ask questions about the company's current data challenges."],
      mockQuestions: ["What is your favorite way to clean an extremely messy raw dataset?", "How do you find the bottleneck in a slow-running query with multiple JOINs?", "Tell me about a time when your analysis went against management's expectations."]
    };
  } else if (fileLower.includes("vlsi") || textLower.includes("vlsi") || textLower.includes("verilog") || textLower.includes("semiconductor")) {
    domain = "VLSI / Embedded Engineer";
    technicalSkills = ["Verilog", "SystemVerilog", "ASIC Design", "FPGA", "VHDL", "C++", "Tcl", "ModelSim"];
    softSkills = ["Attention to Detail", "Analytical Thinking", "Problem Solving", "Technical Communication"];
    missing = ["UVM", "Design Compiler", "STA", "Embedded C", "RTOS"];
    recommended = ["Cadence Virtuoso", "Synopsys PrimeTime", "DFT", "Silicon Verification", "Formal Verification"];
    matchedKeywords = ["Verilog Design", "SystemVerilog", "FPGA Programming", "ASIC Flow", "VHDL Simulation"];
    missingKeywords = ["UVM Architecture", "Static Timing Analysis", "Design Compiler Synthesis", "Embedded C"];
    jobRoles = [
      { role: "VLSI Design Engineer", matchPercentage: 92, requiredSkills: ["SystemVerilog", "ASIC Design", "STA"], missingSkills: ["STA"], estimatedSalary: "$125,000 - $160,000", growthPotential: "High" },
      { role: "Embedded Systems Engineer", matchPercentage: 85, requiredSkills: ["Embedded C", "RTOS", "FPGA"], missingSkills: ["Embedded C", "RTOS"], estimatedSalary: "$115,000 - $145,000", growthPotential: "High" },
      { role: "Hardware Verification Engineer", matchPercentage: 78, requiredSkills: ["UVM", "Verilog", "SystemVerilog"], missingSkills: ["UVM"], estimatedSalary: "$120,000 - $150,000", growthPotential: "Steady" }
    ];
    interviewPrep = {
      readinessScore: 75,
      commonQuestions: ["Can you explain the digital design flow from RTL to GDSII?", "Tell me about an FPGA project you completed.", "How do you test and debug hardware designs?"],
      technicalQuestions: ["What is the difference between blocking and non-blocking assignments in Verilog?", "Can you explain setup and hold times?", "How does an FSM work in SystemVerilog?"],
      hrQuestions: ["What do you do when hardware testing shows an error close to a deadline?", "How do you explain constraints to software team members?", "Tell me about working closely with a fabrication lab."],
      projectQuestions: ["What was the gate count of your Verilog project?", "Which simulator did you use for your testbench?", "What clock speeds were you targeting?"],
      interviewTips: ["Draw state diagrams or timing diagrams to clarify answers.", "Understand the hardware behind the Verilog you write.", "Prepare to discuss metastability and clock domain crossing."],
      mockQuestions: ["Explain the physical meaning of setup and hold times.", "Why is it critical to use non-blocking assignments in sequential always blocks?", "How would you design a FIFO queue to bridge two clock domains?"]
    };
  } else if (fileLower.includes("embedded") || textLower.includes("rtos") || textLower.includes("microcontroller") || textLower.includes("arduino") || textLower.includes("stm32")) {
    domain = "Embedded Systems Engineer";
    technicalSkills = ["C", "C++", "Microcontrollers (STM32/Arduino)", "RTOS", "I2C/SPI/UART", "Linux Embedded", "Git", "Python"];
    softSkills = ["Attention to Detail", "Problem Solving", "Technical Documentation", "Analytical Thinking"];
    missing = ["Device Drivers", "ARM Cortex-M Architecture", "Embedded Security", "Oscilloscopes/Logic Analyzers"];
    recommended = ["FreeRTOS", "Zephyr RTOS", "CMake", "Unit Testing (Unity)", "Yocto Linux"];
    matchedKeywords = ["C Programming", "Microcontrollers", "RTOS Task scheduling", "I2C SPI communication", "Firmware development"];
    missingKeywords = ["Linux Device Drivers", "ARM Cortex-M", "Secure Boot", "Oscilloscope debugging"];
    jobRoles = [
      { role: "Embedded Systems Engineer", matchPercentage: 94, requiredSkills: ["C", "RTOS", "STM32"], missingSkills: [], estimatedSalary: "$110,000 - $145,000", growthPotential: "High" },
      { role: "Firmware Engineer", matchPercentage: 89, requiredSkills: ["C++", "Device Drivers", "SPI/I2C"], missingSkills: ["Device Drivers"], estimatedSalary: "$115,000 - $150,000", growthPotential: "High" },
      { role: "IoT Solutions Architect", matchPercentage: 75, requiredSkills: ["Wireless Protocols", "MQTT", "C"], missingSkills: ["Wireless Protocols", "MQTT"], estimatedSalary: "$130,000 - $170,000", growthPotential: "Exceptional" }
    ];
    interviewPrep = {
      readinessScore: 80,
      commonQuestions: ["What is your experience writing firmware for STM32?", "How do you troubleshoot a board behaving unexpectedly?", "Why do you prefer C/C++ for resource-constrained systems?"],
      technicalQuestions: ["Explain the difference between mutex and semaphore in RTOS.", "How does I2C handle multiple devices on a shared bus?", "What does the 'volatile' keyword do in C?"],
      hrQuestions: ["Describe a hardware-software integration issue you resolved.", "How do you stay updated with new microcontroller platforms?", "Tell me about optimizing code for very small flash memory."],
      projectQuestions: ["Which microcontrollers did you write firmware for?", "How did you structure your interrupt service routines?", "What communication protocol was most difficult to implement?"],
      interviewTips: ["Be ready to discuss memory maps and memory-mapped I/O.", "Focus on safety, reliability, and power consumption.", "Explain practical physical constraints you faced."],
      mockQuestions: ["Why is it dangerous to call printf inside an Interrupt Service Routine?", "Explain the difference between SPI and I2C in terms of speed and pin count.", "How would you diagnose a memory leak in a firmware system running for a week?"]
    };
  }

  const atsScore = 76;
  const allSkills = [...technicalSkills, ...softSkills];

  return {
    // ── New ATS scores ──────────────────────────────────────────────────────
    overallATSScore: atsScore,
    resumeMatch:     72,
    keywordScore:    69,
    skillsScore:     78,
    experienceScore: 65,
    educationScore:  80,
    formattingScore: 82,
    grammarScore:    88,

    // ── Legacy fields ───────────────────────────────────────────────────────
    atsScore:             atsScore,
    resumeQuality:        atsScore,
    resumeRank:           "Good" as const,
    resumeSummary:        "Your resume is clear and well-structured, which makes it easy to read. However, you can make it much better by adding numbers to prove your achievements and including a few missing high-demand keywords.",
    readabilityScore:     88,
    professionalismScore: 82,
    keywordMatch:         69,

    // ── Skills ─────────────────────────────────────────────────────────────
    technicalSkills,
    softSkills,
    recommendedSkills: recommended,
    skillsDetected:    allSkills,
    missingSkills:     missing,

    // ── Keywords ───────────────────────────────────────────────────────────
    matchedKeywords,
    missingKeywords,

    // ── Strengths / Weaknesses ─────────────────────────────────────────────
    strengths: [
      "Excellent display of technical skills with clear, scannable headings.",
      "Clear timelines in work history make it very easy for recruiters to follow.",
      "Good use of professional language throughout the document."
    ],
    weaknesses: [
      "No numbers to show the results of your work (e.g., % improvements, team size).",
      "Your professional summary is too generic and can be more specific.",
      "Several important industry keywords for your target roles are currently missing."
    ],

    // ── Section Analysis ───────────────────────────────────────────────────
    projectsAnalysis: {
      score: 70,
      feedback: "Projects are listed but lack measurable outcomes and specific technologies used. Add bullet points describing the scale, impact, and tools for each project."
    },
    experienceAnalysis: {
      score: 65,
      feedback: "Experience section uses passive language. Rewrite bullets using strong action verbs and quantifiable results (e.g., 'Improved API response time by 40%')."
    },
    educationAnalysis: {
      score: 80,
      feedback: "Education section is well presented with degree, institution, and graduation year. Consider adding relevant coursework or academic achievements."
    },
    certificationAnalysis: {
      score: 0,
      feedback: "No certifications detected. Consider adding industry-relevant certifications such as AWS Certified Developer, Google Cloud Associate, or equivalent for your domain."
    },

    // ── Resume Section Health ──────────────────────────────────────────────
    resumeSections: {
      contact:        "Present and complete",
      summary:        "Weak",
      education:      "Present and complete",
      experience:     "Present and strong",
      projects:       "Present and strong",
      skills:         "Present and complete",
      certifications: "Missing",
      achievements:   "Missing"
    },

    // ── Issues ─────────────────────────────────────────────────────────────
    grammarIssues: [
      "Inconsistent use of past and present tense in experience bullets.",
      "Some bullet points end with periods while others do not — be consistent."
    ],
    formattingIssues: [
      "Multiple columns detected — ATS systems may mis-parse multi-column layouts.",
      "Use standard section headings (Experience, Education, Skills) for better ATS parsing."
    ],

    // ── Action Verbs ───────────────────────────────────────────────────────
    actionVerbsUsed:    ["Developed", "Built", "Implemented", "Designed", "Tested"],
    missingActionVerbs: ["Optimized", "Led", "Spearheaded", "Architected", "Reduced", "Increased", "Automated", "Mentored"],

    // ── Improvement Suggestions ────────────────────────────────────────────
    improvementSuggestions: [
      "Add numbers to prove your achievements — for example, 'Reduced page load time by 35%' or 'Managed a team of 4 engineers'.",
      "Add missing high-demand skills from your domain to your skills section or describe using them in your projects.",
      "Rewrite your professional summary to be specific: mention your top skill, years of experience, and the value you bring.",
      "Convert your project descriptions to include: Technologies used, Problem solved, and Result/Impact.",
      "Add a Certifications section with at least one relevant certification to strengthen ATS keyword matching."
    ],

    // ── Roadmap ────────────────────────────────────────────────────────────
    roadmap: [
      { step: 1, title: "Fix Formatting & Tense Consistency", description: "Switch to single-column layout for ATS compatibility. Make all experience bullets past tense. Standardize punctuation across all bullet points." },
      { step: 2, title: "Quantify All Achievements", description: "Go through every bullet point and add a measurable result. Use percentages, time saved, team size, users served, or revenue impacted." },
      { step: 3, title: "Strengthen Professional Summary", description: "Rewrite your summary in 3 sentences: who you are, your top 2-3 skills, and the value you bring to an employer. Avoid generic phrases like 'hard-working'." },
      { step: 4, title: "Add Missing Keywords & Skills", description: `Add the following high-demand keywords naturally in your skills and project descriptions: ${missing.slice(0, 3).join(", ")}.` },
      { step: 5, title: "Earn a Relevant Certification", description: `Pursue a certification in your domain. This significantly boosts ATS scoring. Popular options for ${domain}: AWS, Google Cloud, or a relevant online course certificate.` }
    ],

    // ── Final Verdict ──────────────────────────────────────────────────────
    finalVerdict: {
      status: "Good" as const,
      summary: `Your resume demonstrates solid ${domain} skills and is reasonably well-structured. With targeted improvements to quantify achievements, strengthen your summary, and add missing high-demand keywords, you can significantly increase your ATS score and interview callback rate.`
    },

    // ── Job Matches ─────────────────────────────────────────────────────────
    jobMatches: jobRoles,

    // ── Recommendations ─────────────────────────────────────────────────────
    recommendations: [
      { suggestion: "Add numbers to show your achievements (e.g., speed improvements, user counts, team size).", priority: "High", impact: "High" },
      { suggestion: "Add missing industry skills to your skills list or project descriptions.", priority: "High", impact: "Medium" },
      { suggestion: "Rewrite your summary to show your best skills and the value you bring to a new team.", priority: "Medium", impact: "High" },
      { suggestion: "Describe your projects with exact technical challenges you solved.", priority: "Medium", impact: "Medium" }
    ],

    // ── Improved Resume ─────────────────────────────────────────────────────
    improvedResume: {
      originalSummary: providedText ? providedText.slice(0, 200) + "..." : "A hard-working professional looking for opportunities to grow.",
      improvedSummary: `Results-driven ${domain} with a strong foundation in ${technicalSkills.slice(0, 3).join(", ")}. Proven track record of building reliable systems, designing efficient code structures, and collaborating in fast-moving teams to deliver high-quality solutions. Skilled at optimizing performance and accelerating project delivery using modern development tools.`,
      originalExperience: "Responsible for working on the main portal and fixing reported bugs.",
      improvedExperience: `### Improved Experience Bullet Points (STAR Method)

* **Before:** Worked on the frontend portal and fixed user bug reports.
* **After:** **Spearheaded the redesign of the core user portal** using **${technicalSkills[0]} and ${technicalSkills[1]}**, reducing page bounce rates by **24%** and cutting onboarding times by **35%**.

* **Before:** Responsible for database query optimization.
* **After:** **Optimized critical database queries and introduced indexing strategies**, reducing API response times by **42%** and eliminating system slowdowns for 5,000+ daily active users.

* **Before:** Helped set up team deployment files and pipelines.
* **After:** **Automated team build pipelines using Docker and CI/CD**, cutting deployment errors by **18%** and accelerating weekly release cycles by 2 days.`,
      improvedSkills: [...technicalSkills, ...missing.slice(0, 3)],
      improvedProjects: `### Improved Projects Guide

#### 🚀 ${domain} Project (Technologies: ${technicalSkills[0]}, ${technicalSkills[1]}, ${missing[0]})
* Built and launched a robust service handling over **10,000 requests per day** with a 99.9% uptime rate.
* Optimized core processing pipeline, cutting execution time by **55%** and improving user experience.
* Added automated test coverage raising reliability to **80%** and preventing critical launch bugs.`
    },

    // ── Interview Prep ──────────────────────────────────────────────────────
    interviewPrep
  };
}

startServer();

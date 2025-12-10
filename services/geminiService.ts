import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const generateProfessionalSummary = async (resumeData: ResumeData): Promise<string> => {
  const { experience, skills, education } = resumeData;
  
  const experienceText = experience.map(exp => `${exp.position} at ${exp.company} (${exp.description})`).join('; ');
  const skillsText = skills.map(s => s.name).join(', ');
  const educationText = education.map(edu => `${edu.degree} from ${edu.institution}`).join(', ');
  
  const prompt = `
    You are a professional resume writer. Write a compelling, professional summary (max 3-4 sentences) for a resume based on the following background.
    Optimize for ATS systems by using relevant industry keywords found in the experience.
    
    Experience: ${experienceText}
    Skills: ${skillsText}
    Education: ${educationText}
    
    The summary should highlight key strengths and career objectives. Do not use "I" or first person excessively; keep it professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Error generating summary:", error);
    throw error;
  }
};

export const improveDescription = async (text: string, role: string): Promise<string> => {
  const prompt = `
    You are an expert career coach and resume writer. Rewrite the following resume bullet point or description to be more impactful.
    
    Role Context: ${role}
    Original Text (user's current draft): "${text}"
    
    Instructions:
    1. Use strong action verbs.
    2. Quantify achievements where possible (or suggest placeholders like [X]%).
    3. Ensure it is ATS-friendly.
    4. Maintain the core meaning of the user's original text but polish the phrasing significantly.
    
    Provide ONLY the rewritten text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || text;
  } catch (error) {
    console.error("Error improving description:", error);
    throw error;
  }
};

export const analyzeJobMatch = async (resumeData: ResumeData, jobDescription: string): Promise<AnalysisResult> => {
  const resumeStr = JSON.stringify(resumeData);
  const prompt = `
    Analyze the match between the following Resume and Job Description (JD).
    
    Resume: ${resumeStr}
    
    Job Description: ${jobDescription}
    
    Identify missing keywords, skills, and gaps. Provide a match score from 0 to 100.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER, description: "Match score from 0 to 100" },
            feedback: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of missing skills or recommendations to improve the match."
            }
          },
          required: ["score", "feedback"]
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("Empty response");
  } catch (error) {
    console.error("Error analyzing job match:", error);
    return { score: 0, feedback: ["Could not analyze job match due to an error."] };
  }
};

export const checkATS = async (resumeData: ResumeData): Promise<AnalysisResult> => {
    const resumeStr = JSON.stringify(resumeData);
    const prompt = `
      Act as an ATS (Applicant Tracking System) scanner. Analyze the following resume data for common issues.
      
      Resume Data: ${resumeStr}
      
      Check for:
      1. Weak action verbs.
      2. Missing contact info.
      3. Short descriptions.
      4. Keyword density.
      
      Provide a score (0-100) and a list of specific issues to fix.
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "ATS compatibility score from 0 to 100" },
              feedback: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of specific ATS issues found."
              }
            },
            required: ["score", "feedback"]
          }
        }
      });
  
      if (response.text) {
          return JSON.parse(response.text) as AnalysisResult;
      }
      throw new Error("Empty response");
    } catch (error) {
      console.error("Error checking ATS:", error);
      return { score: 0, feedback: ["Could not check ATS due to an error."] };
    }
  };
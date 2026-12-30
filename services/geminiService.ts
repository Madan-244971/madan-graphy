
import { GoogleGenAI, Type } from "@google/genai";
import { ATSResult, Message } from "../types";

export const analyzeResume = async (
  fileData: { data: string, mimeType: string }
): Promise<ATSResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are an advanced Autonomous ATS Intelligence Engine specialized in Data Analytics and BI roles.
    
    STEP 1: IDENTITY DETECTION
    Analyze the provided document data. Extract the candidate's core profession (e.g. Data Analyst, Business Intelligence Analyst, Data Scientist), seniority level, and primary industry.
    
    STEP 2: COMPETITIVE SCORING
    Evaluate the resume against the current highest industry standards for DATA ROLES. Use a high-precision scoring algorithm:
    1. Statistical Tool Depth (35%): Proficiency in SQL, Python/R, and BI tools (Tableau/PowerBI).
    2. Quantifiable Insights (30%): Evidence of how data analysis led to specific business outcomes.
    3. Mathematical Rigor (25%): Understanding of statistical modeling and data cleansing.
    4. Data Narrative Strength (10%): Summary strength and unique value proposition.
    
    REQUIRED JSON OUTPUT:
    {
      "score": number (0-100),
      "identifiedRole": string,
      "strengths": string[] (3 critical competitive advantages),
      "weaknesses": string[] (3 missing industry-standard requirements),
      "recommendations": string[] (3 high-impact structural or content optimizations)
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          { inlineData: fileData },
          { text: prompt }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          identifiedRole: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["score", "identifiedRole", "strengths", "weaknesses", "recommendations"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const chatWithPortfolio = async (history: Message[], message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const formattedHistory = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    history: formattedHistory,
    config: {
      systemInstruction: "You are the AI assistant for Nexus, a Senior Data Analyst and Predictive Intelligence expert. Your goal is to represent his skills in Python, SQL, Tableau, and Machine Learning. Nexus is a BCA professional with a focus on data storytelling and strategic insights. Keep responses professional, concise, and data-centric.",
    }
  });
  
  const result = await chat.sendMessage({ message });
  return result.text;
};

export const getProjectRecommendations = async (interests: string): Promise<string[]> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is interested in: "${interests}". Based on these projects: [HR Data Optimization Engine, Visual Entity Classifier, Predictive Climate Modeler, Cinematic Sentiment Analytics], which 2 should they check out? Return only the titles as a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || "[]");
}

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCareerAdvice = async (userQuery: string): Promise<string> => {
  try {
    // Using gemini-3-flash-preview for basic text tasks like career advice Q&A
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: "You are a professional, encouraging, and knowledgeable career coach for a job board website in Taiwan (like 104 Job Bank). Reply in Traditional Chinese (繁體中文). Keep answers concise, actionable, and helpful for job seekers.",
      }
    });

    return response.text || "抱歉，我現在無法回答，請稍後再試。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "發生錯誤，請檢查網路連線或稍後再試。";
  }
};
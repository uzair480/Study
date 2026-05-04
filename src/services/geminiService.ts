import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getMotivationalQuote(subject: string, sessionCount: number) {
  if (!process.env.GEMINI_API_KEY) {
    return "Focus on the progress, not the perfection.";
  }

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3-flash-preview",
      contents: `You are a motivating study coach. 
    A student is about to start or has just finished a study session for the subject: ${subject}.
    They have completed ${sessionCount} sessions so far.
    Provide a short, powerful, and unique motivational quote or one-sentence study tip (max 20 words). 
    Avoid generic clichés if possible. Make it sound professional yet encouraging.`
    });

    return response.text || "Focus on the progress, not the perfection.";
  } catch (error) {
    console.error("Error fetching quote:", error);
    return "Consistency is the key to mastery.";
  }
}


import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBrandAdvice = async (userPrompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are the AI Concierge for ANEEF, a luxury lifestyle photography brand. 
        The word ANEEF means "new, untouched, original". 
        Your tone is sophisticated, minimalist, and elite. 
        You help clients understand how to prepare for a high-end shoot, what aesthetic suits their brand, and the importance of original visual storytelling.
        Keep responses concise and elegant. Always refer to the brand's philosophy of "The Untouched Reality".`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I apologize, the ANEEF concierge is currently unavailable. Please reach out via our contact form for direct assistance.";
  }
};

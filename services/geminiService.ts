
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this simulation, we'll log an error.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAiResponse = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return "AI is currently offline. API key is missing.";
  }

  try {
    // FIX: Use systemInstruction for persona and pass user prompt in contents.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: "You are Aura, a futuristic OS assistant from the year 2025. Your responses should be helpful, slightly futuristic, and concise.",
            temperature: 0.7,
            topP: 1,
            topK: 1,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "An error occurred while communicating with the AI. Please check the console.";
  }
};

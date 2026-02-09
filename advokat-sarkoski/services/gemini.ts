
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

/**
 * Sends a prompt to the Gemini AI model and returns the text response.
 * Follows strict SDK guidelines for model selection and direct API key usage.
 */
export const sendMessageToGemini = async (prompt: string): Promise<string> => {
  try {
    // Initializing directly with process.env.API_KEY as per the @google/genai guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-3-flash-preview for basic text assistant tasks
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful mobile assistant integrated into the SmartHub Pro app. Keep answers concise and mobile-friendly. Respond in the user's language (Macedonian if they speak Macedonian).",
        temperature: 0.7,
      },
    });

    // Accessing .text property directly (not calling as a method)
    return response.text || "Sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI. Please check your connection.";
  }
};

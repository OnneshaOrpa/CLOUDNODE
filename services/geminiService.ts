
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches professional tech/business domain name suggestions based on a keyword using Gemini.
 * Strictly follows @google/genai guidelines for client initialization and response handling.
 */
export const getDomainSuggestions = async (keyword: string): Promise<string[]> => {
  try {
    // Correct initialization: always use named parameter { apiKey: process.env.API_KEY }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 5 professional tech/business domain names related to "${keyword}". 
      Respond ONLY with a comma-separated list of names without any domain extensions or extra text.`,
    });
    
    // Correct extraction: use the .text property directly
    if (response.text) {
      return response.text.split(',').map(s => s.trim());
    }
    return [];
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback professional suggestions in case of API failure
    return ["cloudhost", "nexusnode", "webstream", "prohost", "datalink"];
  }
};

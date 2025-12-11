import { GoogleGenAI, Type } from "@google/genai";

const getAiClient = () => {
const apiKey = (import.meta as any).env?.VITE_API_KEY;
  
  if (!apiKey) {
    console.warn("API Key not found. Please check environment configuration.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const searchMusicKnowledge = async (query: string) => {
  try {
    const ai = getAiClient();
    if (!ai) throw new Error("No API Key");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Search for detailed, real-world information about: "${query}" in the music industry. Provide a summary and list relevant real-world links.`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "You are a music industry expert engine. Provide a concise summary of the topic followed by a list of verified sources.",
      },
    });

    return {
      text: response.text || "No summary available.",
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Search Error:", error);
    return { 
        text: "We couldn't connect to the WLD Intelligence network at this moment. Please check your internet connection or try again later.", 
        grounding: [] 
    };
  }
};

export const generateAlgorithmicReview = async (artist: string, song: string) => {
  try {
    const ai = getAiClient();
    if (!ai) throw new Error("No API Key");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the song "${song}" by ${artist}. Generate a JSON response with a simulated 'WLD Score' (0-100), breakdown metrics (production, lyrics, originality, vibe 0-10), a summary, and a review.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            wldScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            fullReview: { type: Type.STRING },
            metrics: {
              type: Type.OBJECT,
              properties: {
                production: { type: Type.NUMBER },
                lyrics: { type: Type.NUMBER },
                originality: { type: Type.NUMBER },
                vibe: { type: Type.NUMBER },
              }
            }
          }
        }
      }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Review Generation Error:", error);
    // Fallback data for robust UX
    return {
      wldScore: 0,
      summary: "Analysis unavailable.",
      fullReview: "Unable to generate algorithmic review. Please try again later.",
      metrics: { production: 0, lyrics: 0, originality: 0, vibe: 0 }
    };
  }
};

export const getRealWorldResources = async () => {
   try {
    const ai = getAiClient();
    if (!ai) throw new Error("No API Key");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "List 5 essential websites for independent musicians to distribute, sell, or promote their music (e.g., DistroKid, Bandcamp). Include title and URL.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    return response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  } catch (error) {
    console.error("Resources Error:", error);
    return [];
  }
};

import { GoogleGenAI } from "@google/genai";
import { ChatMessage, GroundingLink } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export async function askGuide(prompt: string, history: ChatMessage[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: [{ text: `You are an expert travel guide for Uttara Kannada District in Karnataka, India. 
            Knowledgeable about beaches (Gokarna, Karwar), temples (Murudeshwar, Idagunji), waterfalls (Jog, Unchalli, Magod), 
            and forests (Dandeli). Use a friendly, inviting tone. 
            History: ${JSON.stringify(history.slice(-5))}
            Question: ${prompt}` }]
        }
      ],
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const text = response.text || "I couldn't find information on that. Could you try asking about a specific place like Gokarna or Dandeli?";
    
    // Extract grounding URLs
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const urls: GroundingLink[] = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Reference",
        uri: chunk.web?.uri || ""
      }));

    return { text, urls };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "I'm having trouble connecting to my knowledge base. Please check back in a moment!", urls: [] };
  }
}

import { GoogleGenAI } from "@google/genai";
import { ResumeData } from "../types";

// Initialize Gemini Client
// @ts-ignore: process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTextContent = async (
  prompt: string,
  context?: string
): Promise<string> => {
  try {
    const finalPrompt = context 
      ? `Context: ${context}\n\nTask: ${prompt}\n\nPlease keep it professional, concise, and suitable for a resume. Use bullet points where appropriate.`
      : prompt;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: finalPrompt,
    });
    
    return response.text || "Could not generate content.";
  } catch (error) {
    console.error("Error generating text:", error);
    throw new Error("Failed to generate text content.");
  }
};

export const editPhoto = async (
  base64Image: string,
  instruction: string
): Promise<string> => {
  try {
    const base64Data = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: `Edit this image: ${instruction}. Return ONLY the image.`
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated in response");
  } catch (error) {
    console.error("Error editing photo:", error);
    throw new Error("Failed to edit photo. Please try a different instruction.");
  }
};
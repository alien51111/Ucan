import { GoogleGenAI } from "@google/genai";

export const getBusinessAdvice = async (prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are Ucan AI, an expert business consultant for the Iraqi market. You provide concise, professional, and actionable advice on B2B strategies, local regulations, and growth opportunities in Iraq. Your tone is futuristic, encouraging, and highly intelligent.",
      }
    });
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Connection to Neural Net failed. Please try again.";
  }
};

export const scanDocument = async (base64Image: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: "Analyze this image. If it is a business card or document, extract the Company Name, Contact Person, Email, and Phone Number. Format the output as a clean, futuristic summary. If it's not a document, describe what you see briefly."
          }
        ]
      }
    });
    return response.text || "Scan failed to interpret data.";
  } catch (error) {
    console.error("Scan Error:", error);
    return "Optical recognition system offline.";
  }
};

export const generateLogo = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Logo Gen Error:", error);
    return null;
  }
};
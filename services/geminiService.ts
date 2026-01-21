import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is handled securely or via backend proxy for production

export const generateTokenIdea = async (): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key not found. Returning mock response.");
    return "CyberCat (CCAT) - A memecoin for futuristic felines on Base.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = 'gemini-3-flash-preview';
    
    const prompt = `
      Generate a creative, catchy, and funny idea for a new meme token or utility token on the Base L2 blockchain.
      Include a Name, Ticker Symbol, and a 1-sentence description.
      Format: "Name (TICKER) - Description"
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Failed to generate idea.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI. Try again.";
  }
};
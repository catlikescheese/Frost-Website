import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client strictly according to guidelines
const ai = new GoogleGenAI({ apiKey });

export const evaluateBrandIdea = async (userIdea: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are the AI creative director for a new futuristic brand called "Frost".
        The brand values are: Reliability, Trust, Hard Work, and "Cool" aesthetics (Ice/Frost theme).
        The app's specific purpose is still being debated.

        A user has submitted this idea for what the app could be: "${userIdea}"

        Analyze this idea.
        1. If it fits the brand values, be encouraging and suggest how "Frost" could make it unique with an "Ice" twist.
        2. If it doesn't fit (e.g., it's silly or untrustworthy), gently steer them back to something reliable and solid.
        3. Keep the tone professional but cool, slightly mysterious, and innovative.
        4. Keep the response under 100 words.
      `,
    });

    return response.text || "Our systems are frozen. Please try again later.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "A temporary freeze in the network prevented us from processing your idea.";
  }
};
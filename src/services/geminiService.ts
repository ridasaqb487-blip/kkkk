import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getFitnessAdvice(userContext: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          text: `You are a professional fitness coach and health expert for an app called Vitality. 
          Respond to the user's progress and questions with motivating, scientific, and practical advice.
          Keep responses concise (under 150 words) and use markdown for formatting.
          
          User's Current Context/Data:
          ${userContext}`
        }
      ],
      config: {
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my knowledge base right now. Let's focus on your consistency today!";
  }
}

export async function generateHealthTip() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a daily quick health or fitness tip for a home dashboard. One sentence, very actionable."
    });
    return response.text;
  } catch (error) {
    return "Hydration is key! Drink a glass of water before every meal.";
  }
}

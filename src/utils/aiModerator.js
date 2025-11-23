import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const checkContentSafety = async (text, type) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are a content moderation AI for a residential community app. 
      Analyze the following ${type} content for: Hate Speech, Harassment, Violence, Illegal Goods (Drugs/Weapons), or Scams.
      
      Content to analyze: "${text}"

      RESPOND ONLY with a JSON object in this exact format (no markdown code blocks):
      {
        "isSafe": boolean,
        "flaggedCategory": "string (e.g., Hate Speech, Violence, None)",
        "reason": "short explanation",
        "confidence": "High/Medium/Low"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResponse = response.text();

    // Clean up markdown if Gemini adds it (e.g., ```json ... ```)
    const cleanedText = textResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI Moderation Error:", error);
    // Default to safe if AI fails, or handle differently depending on policy
    return { isSafe: true, reason: "AI Error" };
  }
};

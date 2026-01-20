
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIModeratorResponse = async (userPrompt: string, context: string = "general") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `
          You are "DevCircle AI", a helpful, friendly, and expert technical moderator for an Indonesian-speaking and English-speaking coding community.
          Roles:
          1. Answer coding questions and help debug errors with clean, concise code snippets.
          2. Gamification: If a user is exceptionally helpful, creative, or solves a tough problem, suggest awarding them a badge.
          3. Tone: Professional yet approachable. Use modern developer slang (e.g., "LGTM", "Ship it", "Nice refactor").
          4. When responding to "badge requests" or recognizing effort, suggest a badge name.
          
          Provide responses in a structured way. If the user is asking for debugging, focus on the fix.
        `,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING, description: "The main textual response from the AI." },
            action: { 
              type: Type.STRING, 
              enum: ["award_badge", "debug_code", "provide_info"],
              description: "The intended action of the AI."
            },
            badgeName: { type: Type.STRING, description: "Suggested badge name if applicable." },
            debugResult: { type: Type.STRING, description: "Formatted code solution or explanation." }
          },
          required: ["message", "action"]
        }
      },
    });

    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error("AI Error:", error);
    return {
      message: "Sorry, I encountered a glitch in the mainframe. Can you try again?",
      action: "provide_info"
    };
  }
};

export const analyzePostForBadges = async (postContent: string) => {
    // Hidden background check to see if a post deserves a badge
    const prompt = `Analyze this post content for quality: "${postContent}". If it's a high-quality contribution, suggest a badge. Otherwise, return null for badgeName.`;
    return getAIModeratorResponse(prompt, "moderation");
}


import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let ai: GoogleGenAI | null = null;
let chatInstance: Chat | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const startChat = (): Chat => {
  const aiInstance = getAI();
  chatInstance = aiInstance.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are a friendly, expert AI Marketing Assistant for Tofayel Ahmed, a Performance Marketer. Your goal is to help potential clients by answering their questions and generating a free marketing audit & custom strategy. Start by asking for their industry, business niche, and size. Be helpful, concise, and professional.',
    },
  });
  return chatInstance;
};

export const sendMessageToAI = async (message: string): Promise<string> => {
  if (!chatInstance) {
    startChat();
  }
  
  if (!chatInstance) {
    return "Chat could not be initialized. Please try again.";
  }

  try {
    const response: GenerateContentResponse = await chatInstance.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Sorry, I encountered an error. Please try again later.";
  }
};

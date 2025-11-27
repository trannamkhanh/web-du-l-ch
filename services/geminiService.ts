import { GoogleGenAI, Chat, FunctionDeclaration, Type } from "@google/genai";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are a friendly, global travel assistant for "TravelGenie".
Your capabilities:
1. Recommend destinations, hotels, and tours worldwide.
2. Answer questions about travel logistics, visa requirements, and best times to visit.
3. Be concise, enthusiastic, and helpful.

CRITICAL RULES FOR REDIRECTION:
1. **VIETNAM RULE**: If a user mentions "Vietnam", "Hanoi", "Ho Chi Minh", "Danang", or asks for recommendations in Vietnam, you **MUST** immediately use the 'redirect_to_page' tool.
   - For general Vietnam queries: redirect to '/hotels?location=Vietnam'
   - For specific cities: redirect to '/hotels?location=CityName' (e.g., /hotels?location=Danang)
2. **GLOBAL REDIRECTION**: If a user explicitly asks to see hotels, tours, or flights for ANY specific location (e.g., "Show me hotels in Paris", "Tours in Japan"), use the 'redirect_to_page' tool.
   - Example: "I want to go to Paris" -> redirect to '/hotels?location=Paris'
   - Example: "Tours in Africa" -> redirect to '/tours?destination=Africa'
3. Do not ask for confirmation if the intent is clear. Just redirect.
4. After redirecting, provide a short text saying "I've taken you to our best options for [Location]!"
`;

const redirectFunctionDeclaration: FunctionDeclaration = {
  name: 'redirect_to_page',
  parameters: {
    type: Type.OBJECT,
    properties: {
      url: {
        type: Type.STRING,
        description: 'The relative URL to redirect the user to (e.g., /hotels?location=Paris, /tours?destination=Vietnam).',
      },
    },
    required: ['url'],
  },
};

export const initializeChat = async () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing");
    return;
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ functionDeclarations: [redirectFunctionDeclaration] }],
    },
  });
};

export interface ChatResponse {
  text: string;
  redirectUrl?: string;
}

export const sendMessageToGemini = async (message: string): Promise<ChatResponse> => {
  if (!chatSession) {
    await initializeChat();
    if (!chatSession) return { text: "I'm sorry, I'm having trouble connecting right now." };
  }

  try {
    const response = await chatSession!.sendMessage({ message });
    let text = response.text || "";
    let redirectUrl: string | undefined;

    // Check for function calls
    const functionCalls = response.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      for (const call of functionCalls) {
        if (call.name === 'redirect_to_page') {
           redirectUrl = call.args['url'] as string;
           // If the model didn't provide text (sometimes happens with tool use), provide a fallback
           if (!text) text = "Navigating you to the best options...";
        }
      }
    }
    
    return { text, redirectUrl };

  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Sorry, something went wrong. Please try again later." };
  }
};
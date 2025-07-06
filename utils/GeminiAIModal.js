// geminiai.js

import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });

// Chat Session (sir's method)
export const chatSession = ai.chats.create({
  model: 'gemini-2.0-flash',
  
});

// Optional: You can keep this only if you want to test one-time generation separately
export async function testGenerateContent() {
  const config = {
    thinkingConfig: { thinkingBudget: -1 },
    responseMimeType: 'text/plain',
  };

  const model = 'gemini-2.5-pro';

  const contents = [
    {
      role: 'user',
      parts: [{ text: 'Write a small poem about friendship.' }],
    },
  ];

  try {
    const response = await ai.models.generateContentStream({ model, config, contents });
    for await (const chunk of response) {
      console.log(chunk.text);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}


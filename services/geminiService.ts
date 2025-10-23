import { GoogleGenAI, Modality } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd show a UI element asking the user to configure their key
  console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const MOCK_DELAY = 1500;

export const askQuestion = async (context: string, question: string): Promise<string> => {
  if (!ai) {
    return new Promise(resolve => setTimeout(() => resolve("This is a mock response because the API key is not configured. In a real application, I would answer your question based on the provided context."), MOCK_DELAY));
  }
  
  try {
    const prompt = `Based on the following context, please answer the user's question concisely and helpfully.
    
    Context:
    ---
    ${context}
    ---
    
    Question: ${question}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I encountered an error while trying to answer your question. Please check the console for details.";
  }
};

export const generatePodcastScript = async (content: string): Promise<string> => {
  if (!ai) {
    return new Promise(resolve => setTimeout(() => resolve(`
### AI产品经理播客 - 模拟脚本

**(开场音乐)**

**小A:** 大家好，欢迎收听《AI产品经理第一课》！我是主持人小A。

**小I:** 我是AI专家小I。今天我们要聊的话题是... (这是一个模拟的播客脚本，因为API密钥未配置。)

**小A:** 听起来很有趣！那我们开始吧。

**(结束音乐)**
    `), MOCK_DELAY));
  }

  try {
    const prompt = `You are a scriptwriter for a podcast show aimed at product managers learning about AI. Your task is to create an engaging and easy-to-understand podcast script in Chinese based on the following content.

The script must be a dialogue between two hosts:
- 小A: An insightful and curious product manager, who asks clarifying questions.
- 小I: An AI expert, who provides clear, expert explanations using simple analogies.

The tone should be informative yet conversational. The script should have a short intro, a main discussion body where they break down the complex topics, and a concluding summary. Ensure the dialogue flows naturally between 小A and 小I.
    
Content to transform into a podcast script:
---
${content}
---
`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API for podcast generation:", error);
    return "Sorry, I encountered an error while generating the podcast script. Please check the console for details.";
  }
};

export const generatePodcastAudio = async (script: string): Promise<string> => {
    if (!ai) {
        console.warn("Cannot generate audio in mock mode.");
        return "";
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: script }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    multiSpeakerVoiceConfig: {
                        speakerVoiceConfigs: [
                            {
                                speaker: '小A',
                                voiceConfig: {
                                    prebuiltVoiceConfig: { voiceName: 'Kore' }
                                }
                            },
                            {
                                speaker: '小I',
                                voiceConfig: {
                                    prebuiltVoiceConfig: { voiceName: 'Puck' }
                                }
                            }
                        ]
                    }
                },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || "";

    } catch(error) {
        console.error("Error calling Gemini TTS API:", error);
        return "";
    }
}
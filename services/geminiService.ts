import { GoogleGenAI, Type, Modality } from "@google/genai";
import { LessonData } from "../types";
import { decodeAudioData, playAudioBuffer } from "./audioService";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

// --- Lesson Generation ---

export const generateLesson = async (grade: string, storyStyle?: string): Promise<LessonData> => {
  const ai = getClient();
  
  // Define the strict schema for the lesson
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      words: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            term: { type: Type.STRING },
            pronunciation: { type: Type.STRING, description: "Phonetic spelling, e.g., 'el-e-phant'" },
            definition: { type: Type.STRING, description: "Simple definition for kids" },
            example: { type: Type.STRING, description: "Example sentence" },
          },
          required: ["term", "pronunciation", "definition", "example"],
        },
      },
      story: {
        type: Type.STRING,
        description: "A short story (approx 150 words) incorporating the words. Wrap the vocabulary words in **asterisks** (e.g., **word**) within the text.",
      },
      quiz: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 4 possible answers"
            },
            correctAnswerIndex: { 
              type: Type.INTEGER, 
              description: "Index of the correct answer (0-3)" 
            },
          },
          required: ["question", "options", "correctAnswerIndex"],
        },
      },
    },
    required: ["words", "story", "quiz"],
  };

  let stylePrompt = "";
  if (storyStyle) {
    stylePrompt = `The story should be written in a style similar to "${storyStyle}".`;
  }

  const prompt = `Generate a fun and educational vocabulary lesson for a student in Grade ${grade}. 
  The lesson should include 5 vocabulary words suitable for this grade level.
  1. Provide the words with phonetic pronunciation, a kid-friendly definition, and an example sentence.
  2. Write a short, engaging adventure story using all 5 words. ${stylePrompt} Bold the words in the story using markdown asterisks (**word**).
  3. Create a 3-question multiple-choice quiz to test understanding of the words.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    const data = JSON.parse(text) as Omit<LessonData, 'gradeLevel'>;
    return { ...data, gradeLevel: grade };

  } catch (error) {
    console.error("Error generating lesson:", error);
    throw error;
  }
};

// --- Text to Speech ---

let audioContext: AudioContext | null = null;

export const speakText = async (text: string) => {
  const ai = getClient();
  
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  }

  // Resume context if suspended (browser autoplay policy)
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore is a nice friendly voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (base64Audio) {
      const buffer = await decodeAudioData(base64Audio, audioContext);
      playAudioBuffer(buffer, audioContext);
    }
  } catch (error) {
    console.error("TTS Error:", error);
  }
};
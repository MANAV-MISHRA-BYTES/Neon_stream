import { GoogleGenAI } from "@google/genai";
import { Movie } from "../types";
import { MOCK_MOVIES } from "../constants";

// Helper to determine which model to use.
const MODEL_NAME = "gemini-2.5-flash";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }
  return new GoogleGenAI({ apiKey });
};

export const getGeminiRecommendation = async (userPrompt: string): Promise<string> => {
  try {
    const ai = getAiClient();

    // We feed the database context to Gemini so it can recommend from our list or generally.
    const movieContext = MOCK_MOVIES.map(m => `${m.title} (${m.year}) - ${m.genre.join(', ')}`).join('\n');

    const prompt = `
      You are a movie recommendation expert for a website called "NeonStream AI".
      
      Here is our current catalog of movies:
      ${movieContext}

      The user is asking: "${userPrompt}"

      If the user's request matches something in our catalog, recommend that specific movie with enthusiasm.
      If not, recommend a popular real-world movie that fits their description and explain why.
      Keep the response short (under 50 words) and punchy. Use a friendly, futuristic tone.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "I couldn't generate a recommendation at this time.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, my neural networks are currently offline. Please try again later.";
  }
};

export const getMovieInsights = async (movieTitle: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Provide 3 short, interesting, and lesser-known fun facts or a mini-review about the movie "${movieTitle}".
      Format it as a bulleted list.
      Keep it under 60 words total.
      Tone: Excited, Cinematic, Tech-savvy.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Data unavailable.";
  } catch (error) {
    return "Real-time insights unavailable.";
  }
};

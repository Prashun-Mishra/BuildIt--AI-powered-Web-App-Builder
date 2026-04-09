import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Keep 2.5-flash first as requested, then safe fallbacks.
const MODELS = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];

const generateContent = async (prompt) => {
  if (!genAI) {
    throw new Error("GEMINI_API_KEY is missing. Set it in your .env file.");
  }

  let lastError;

  for (const modelName of MODELS) {
    try {
      console.log(`Trying model: ${modelName}...`);
      const result = await genAI.models.generateContent({
        model: modelName,
        contents: prompt,
      });
      const response = result.text;
      console.log(`Success with model: ${modelName}`);
      if (!response) {
        throw new Error(`Empty response from ${modelName}`);
      }
      return response;
    } catch (error) {
      console.error(`${modelName} failed:`, error.message?.substring(0, 100));
      lastError = error;
      // Try next model for transient / model-availability errors.
      if (
        error.message?.includes("429") ||
        error.message?.toLowerCase().includes("quota") ||
        error.message?.includes("503") ||
        error.message?.includes("404") ||
        error.message?.toLowerCase().includes("not found")
      ) {
        continue;
      }
      // For other errors, stop immediately.
      break;
    }
  }

  console.error("All models failed. Last error:", lastError?.message?.substring(0, 200));
  throw new Error(`Gemini API failed: ${lastError?.message}`);
};

// Quick startup check
const checkApiKey = async () => {
  if (!apiKey) {
    console.error("WARNING: GEMINI_API_KEY is not set in .env!");
    return;
  }
  console.log(`Gemini API Key loaded: ${apiKey.substring(0, 8)}...${apiKey.substring(apiKey.length - 4)}`);
};

export { generateContent, checkApiKey };
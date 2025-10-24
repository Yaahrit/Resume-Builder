import dotenv from "dotenv";
import OpenAI from "openai";

// ✅ Load environment variables
dotenv.config();

// ✅ Initialize Gemini (via OpenAI-compatible API)
const ai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY, // use Gemini API key
  baseURL: process.env.OPENAI_BASE_URL, // Gemini-compatible endpoint
});

export default ai;

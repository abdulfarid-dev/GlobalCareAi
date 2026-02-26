import dotenv from "dotenv";
import OpenAI from "openai";

// Ensure env vars are loaded even when this module is imported directly.
dotenv.config();

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

import { openai } from "../../config/openai.js";

export const isMedicalQuery = async (message) => {
  try {
    if (!message || typeof message !== "string") return false;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      max_tokens: 5, // 🔥 prevent long responses
      messages: [
        {
          role: "system",
          content: `
You are a strict domain classifier for a Medical Tourism AI system.

Classify the user message into ONLY one of these labels:

- medical   → If related to healthcare, doctors, hospitals, treatment, medical tourism, visa, symptoms, surgery, recovery, cost, accommodation for patients, etc.
- greeting  → If simple greeting like hi, hello, salam, assalamualaikum, good morning, etc.
- non-medical → Anything unrelated (food, flights, coding, politics, sports, etc.)

Respond with ONLY one word:
medical
greeting
or
non-medical

Do not explain.
          `
        },
        {
          role: "user",
          content: message
        }
      ],
    });

    const result = completion.choices[0].message.content
      .trim()
      .toLowerCase();

    return result;

  } catch (error) {
    console.error("❌ Domain Guard Error:", error.message);
    return "non-medical"; // safe fallback
  }
};
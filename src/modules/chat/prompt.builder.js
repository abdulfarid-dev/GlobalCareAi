import { GLOBALCARE_POLICY_PROMPT } from "./policy.js";

export const buildPrompt = (context, userMessage) => {
  return `
${GLOBALCARE_POLICY_PROMPT}

Answer ONLY from the provided database context.
If context is not relevant, give general medical tourism guidance.
Do not invent hospital or doctor names.

Context:
${context}

User Question:
${userMessage}
`;
};

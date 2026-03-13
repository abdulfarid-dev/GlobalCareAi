import { createEmbedding } from "./embedding.service.js";
import { searchSimilarDocuments } from "./vector.service.js";
import { openai } from "../../config/openai.js";
import { buildPrompt } from "./prompt.builder.js";
import { isMedicalQuery } from "./domain.guard.js";
import { GLOBALCARE_POLICY_PROMPT, requiresHumanSupport } from "./policy.js";



    import { rankHospitals } from "../recommendation/ranking.service.js";
    import { extractQueryEntities } from "../query/entityExtractor.service.js";



console.log("🚀 RAG Service Running...");

// 🔹 Generic fallback (Medical but not in DB)
const getGenericResponseStream = async (userMessage) => {
  const prompt = `
${GLOBALCARE_POLICY_PROMPT}

User Question:
${userMessage}

We do not have exact hospital or doctor database information for this query.

Provide short and helpful medical tourism guidance.
Keep response under 120 words.
Do NOT invent hospital or doctor names.
`;

  return await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    max_tokens: 100,
    stream: true, // 🔥 ENABLE STREAM
    messages: [{ role: "user", content: prompt }],
  });
};



export const generateRAGResponse = async (userMessage) => {
  try {
    if (requiresHumanSupport(userMessage)) {
      return await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.2,
        max_tokens: 120,
        stream: true,
        messages: [
          {
            role: "system",
            content: `${GLOBALCARE_POLICY_PROMPT}
For this response, output EXACTLY two lines:
Line 1: HUMAN_SUPPORT_REQUIRED
Line 2: A brief explanation in the user's language that a medical coordinator will assist.`,
          },
          {
            role: "user",
            content: `User message: ${userMessage}`,
          },
        ],
      });
    }

    // 🔒 STEP 0 — Domain Guard
    const classification = await isMedicalQuery(userMessage);

    if (classification === "greeting") {
      // Return fake small stream
      return await openai.chat.completions.create({
        model: "gpt-4o-mini",
        stream: true,
        messages: [
          {
            role: "system",
            content: GLOBALCARE_POLICY_PROMPT
          },
          {
            role: "user",
            content: "Say hello and introduce yourself as GlobalCare AI assistant."
          },
        ],
      });
    }

    if (classification === "non-medical") {
      return await openai.chat.completions.create({
        model: "gpt-4o-mini",
        stream: true,
        messages: [
          {
            role: "system",
            content: GLOBALCARE_POLICY_PROMPT
          },
          {
            role: "user",
            content: "Tell user politely that only medical tourism queries are supported."
          },
        ],
      });
    }

    // ✅ qury extracter before embadding

const entities = extractQueryEntities(userMessage);
    console.log("🔍 Query Entities:", entities);
    // 1️⃣ Create embedding
    const queryEmbedding = await createEmbedding(userMessage);

    // 2️⃣ Vector search
    const documents = await searchSimilarDocuments(queryEmbedding);

    console.log("📄 Documents Found:", documents.length);
    console.log("📊 Top Score:", documents[0]?.score);




    // multi fector check after vector search
const rankedResults = rankHospitals(documents);

console.log("🏥 Top Recommendation:", rankedResults[0]);

    // 3️⃣ Similarity threshold check
    if (!documents.length || documents[0]?.score < 0.65) {
      console.log("⚠️ Low similarity — fallback mode");
      return await getGenericResponseStream(userMessage);
    }

    // 4️⃣ Build structured context
    const context = documents
      .slice(0, 3)
      .map((doc, index) => `Source ${index + 1}:\n${doc.content}`)
      .join("\n\n");

    // 5️⃣ Build final prompt
    const finalPrompt = buildPrompt(context, userMessage);

    // 6️⃣ STREAM GPT RESPONSE
    return await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: 400,
      stream: true, // 🔥 REAL STREAM
      messages: [
        {
          role: "system",
          content: GLOBALCARE_POLICY_PROMPT,
        },
        {
          role: "user",
          content: finalPrompt,
        },
      ],
    });

  } catch (error) {
    console.error("❌ RAG Error:", error.message);

    return await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      messages: [
        {
          role: "system",
          content: GLOBALCARE_POLICY_PROMPT,
        },
        {
          role: "user",
          content: "Apologize briefly and say something went wrong."
        }
      ],
    });
  }
};















// import { createEmbedding } from "./embedding.service.js";
// import { searchSimilarDocuments } from "./vector.service.js";
// import { openai } from "../../config/openai.js";
// import { buildPrompt } from "./prompt.builder.js";
// import { isMedicalQuery } from "./domain.guard.js";



//     import { rankHospitals } from "../recommendation/ranking.service.js";
//     import { extractQueryEntities } from "../query/entityExtractor.service.js";



// console.log("🚀 RAG Service Running...");

// // 🔹 Generic fallback (Medical but not in DB)
// const getGenericResponseStream = async (userMessage) => {
//   const prompt = `
// You are AlhindMedicare AI.

// User Question:
// ${userMessage}

// We do not have exact hospital or doctor database information for this query.

// Provide short and helpful medical tourism guidance.
// Keep response under 120 words.
// Do NOT invent hospital or doctor names.
// `;

//   return await openai.chat.completions.create({
//     model: "gpt-4o-mini",
//     temperature: 0.3,
//     max_tokens: 100,
//     stream: true, // 🔥 ENABLE STREAM
//     messages: [{ role: "user", content: prompt }],
//   });
// };



// export const generateRAGResponse = async (userMessage) => {
//   try {

//     // 🔒 STEP 0 — Domain Guard
//     const classification = await isMedicalQuery(userMessage);

//     if (classification === "greeting") {
//       // Return fake small stream
//       return await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         stream: true,
//         messages: [
//           {
//             role: "user",
//             content: "Say hello and introduce yourself as AlhindMedicare AI assistant."
//           }
//         ],
//       });
//     }

//     if (classification === "non-medical") {
//       return await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         stream: true,
//         messages: [
//           {
//             role: "user",
//             content: "Tell user politely that only medical tourism queries are supported."
//           }
//         ],
//       });
//     }

//     // ✅ qury extracter before embadding

// const entities = extractQueryEntities(userMessage);
//     console.log("🔍 Query Entities:", entities);
//     // 1️⃣ Create embedding
//     const queryEmbedding = await createEmbedding(userMessage);

//     // 2️⃣ Vector search
//     const documents = await searchSimilarDocuments(queryEmbedding);

//     console.log("📄 Documents Found:", documents.length);
//     console.log("📊 Top Score:", documents[0]?.score);




//     // multi fector check after vector search
// const rankedResults = rankHospitals(documents);

// console.log("🏥 Top Recommendation:", rankedResults[0]);

//     // 3️⃣ Similarity threshold check
//     if (!documents.length || documents[0]?.score < 0.65) {
//       console.log("⚠️ Low similarity — fallback mode");
//       return await getGenericResponseStream(userMessage);
//     }

//     // 4️⃣ Build structured context
//     const context = documents
//       .slice(0, 3)
//       .map((doc, index) => `Source ${index + 1}:\n${doc.content}`)
//       .join("\n\n");

//     // 5️⃣ Build final prompt
//     const finalPrompt = buildPrompt(context, userMessage);

//     // 6️⃣ STREAM GPT RESPONSE
//     return await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       temperature: 0.3,
//       max_tokens: 400,
//       stream: true, // 🔥 REAL STREAM
//       messages: [
//         {
//           role: "user",
//           content: finalPrompt,
//         },
//       ],
//     });

//   } catch (error) {
//     console.error("❌ RAG Error:", error.message);

//     return await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       stream: true,
//       messages: [
//         {
//           role: "user",
//           content: "Apologize briefly and say something went wrong."
//         }
//       ],
//     });
//   }
// };

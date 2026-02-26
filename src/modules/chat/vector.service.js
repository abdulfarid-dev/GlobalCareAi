import { AiDocument } from "../../models/aiDocument.model.js";

export const searchSimilarDocuments = async (
  queryEmbedding,
  options = {}
) => {
  try {
    const {
      limit = 5,
      typeFilter = null, // optional: "doctor" | "hospital" | "knowledge"
    } = options;

    const pipeline = [
      {
        $vectorSearch: {
          index: "vector_index",
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: 100,
          limit,
          ...(typeFilter && {
            filter: { type: typeFilter }
          })
        }
      },
      {
        $project: {
          content: 1,
          type: 1,
          score: { $meta: "vectorSearchScore" }
        }
      }
    ];

    const results = await AiDocument.aggregate(pipeline);

    return results;

  } catch (error) {
    console.error("❌ Vector Search Error:", error.message);
    return [];
  }
};

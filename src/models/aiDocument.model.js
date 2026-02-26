// import mongoose from "mongoose";

// const aiDocumentSchema = new mongoose.Schema(
//   {
//     type: {
//       type: String, // hospital | doctor | treatment
//       required: true,
//     },
//     referenceId: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//     },
//     content: {
//       type: String,
//       required: true,
//     },
//     embedding: {
//       type: [Number], // vector array
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// // 🔥 Prevent duplicate for same entity
// aiDocumentSchema.index(
//   { referenceId: 1, type: 1 },
//   { unique: true }
// );

// export const AiDocument = mongoose.model("AiDocument", aiDocumentSchema);




// -----------------

import mongoose from "mongoose";

const aiDocumentSchema = new mongoose.Schema({

  type: {
    type: String,
    enum: ["doctor", "hospital", "treatment", "knowledge"],
    required: true,
    index: true
  },

  entityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    index: true
  },

  title: {
    type: String
  },

  content: {
    type: String,
    required: true
  },

  embedding: {
    type: [Number],
    required: true
  },

  metadata: {
    city: String,
    specialization: String,
    category: String
  }

}, { timestamps: true });

export const AiDocument = mongoose.model("AiDocument", aiDocumentSchema);
import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  slug: {
    type: String,
    unique: true,
    index: true
  },

  category: {
    type: String,
    enum: [
      "visa-process",
      "treatment-process",
      "cost-guide",
      "travel-guide",
      "post-treatment-care"
    ],
    index: true
  },

  content: {
    type: String,
    required: true
  },

  source: {
    type: String   // PDF name or website source
  },

  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  }

}, { timestamps: true });

export const Knowledge = mongoose.model("Knowledge", knowledgeSchema);
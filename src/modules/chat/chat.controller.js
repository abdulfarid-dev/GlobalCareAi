import { generateRAGResponse } from "./rag.service.js";
import Chat from "../../models/chat.model.js";

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message required",
      });
    }

    // 🔹 Streaming headers
    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Transfer-Encoding", "chunked");

    // 🔹 Call RAG service with streaming
    let fullReply = "";

    const stream = await generateRAGResponse(message);

    for await (const chunk of stream) {
      const content = chunk?.choices?.[0]?.delta?.content || "";

      if (content) {
        fullReply += content;
        res.write(content); // 🔥 Real-time streaming
      }
    }

    // 🔹 Save to DB AFTER streaming complete
    await Chat.create({
      userMessage: message,
      aiReply: fullReply,
    });

    res.end();

  } catch (error) {
    console.error("Chat Error:", error.message);
    res.status(500).end("Server Error");
  }
};
import { generateRAGResponse } from "./rag.service.js";
import Chat from "../../models/chat.model.js";
import { detectTrackedTreatment } from "./policy.js";

export const renderChatPage = (req, res) => {
  res.render("chat");
};

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message required",
      });
    }

    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Transfer-Encoding", "chunked");

    let fullReply = "";
    const detectedTreatment = detectTrackedTreatment(message);

    if (detectedTreatment) {
      const treatmentHeader = `TREATMENT_DETECTED: ${detectedTreatment}\n`;
      fullReply += treatmentHeader;
      res.write(treatmentHeader);
    }

    const stream = await generateRAGResponse(message);

    for await (const chunk of stream) {
      const content = chunk?.choices?.[0]?.delta?.content || "";

      if (content) {
        fullReply += content;
        res.write(content);
      }
    }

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

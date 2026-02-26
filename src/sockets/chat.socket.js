/* =====================================================
   CHAT SOCKET LOGIC
   -----------------------------------------------------
   Handles:
   ✔ Room joining
   ✔ Human request flow
   ✔ Human accept flow
   ✔ Real-time messaging
   ✔ DB storage
   ✔ Chat ending
===================================================== */

import Message from "../models/message.model.js";

export default function registerChatSocket(io) {

  io.on("connection", (socket) => {

    console.log("🔌 Connected:", socket.id);

    /* =================================================
       JOIN ROOM
    ================================================= */
    socket.on("joinRoom", (roomId) => {

      socket.join(roomId);
      socket.roomId = roomId;   // store for later use

      console.log(`📌 Joined room: ${roomId}`);
    });


    /* =================================================
       USER REQUESTS HUMAN
    ================================================= */
    socket.on("requestHuman", (roomId) => {

      console.log(`🙋 Human requested for room: ${roomId}`);

      // Notify admin dashboard
      io.emit("newHumanRequest", roomId);
    });


    /* =================================================
       ADMIN ACCEPTS CHAT
    ================================================= */
    socket.on("acceptHuman", (roomId) => {

      console.log(`✅ Chat accepted for room: ${roomId}`);

      // Notify only that specific user room
      io.to(roomId).emit("humanAccepted");
    });


    /* =================================================
       REAL-TIME MESSAGE (Human Mode)
    ================================================= */
    socket.on("sendMessage", async ({ roomId, sender, message }) => {

      try {

        // Save to DB
        await Message.create({
          roomId,
          sender,
          message
        });

        // Emit to room
        io.to(roomId).emit("receiveMessage", {
          roomId,
          sender,
          message
        });

        console.log(`💬 Message in room ${roomId}`);

      } catch (error) {
        console.error("❌ Message Error:", error.message);
      }

    });


    /* =================================================
       END CHAT
    ================================================= */
    socket.on("endChat", (roomId) => {

      console.log(`❌ Chat ended for room: ${roomId}`);

      io.to(roomId).emit("chatEnded");
    });


    /* =================================================
       DISCONNECT
    ================================================= */
    socket.on("disconnect", () => {
      console.log("🔴 Disconnected:", socket.id);
    });

  });

}
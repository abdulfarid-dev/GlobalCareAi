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
     let activeRooms = new Map();   // 🔥 Responsible for storing all live user rooms

    export default function registerChatSocket(io) {

      io.on("connection", (socket) => {
      console.log("🔌 Connected:", socket.id);

                      /* =================================================
                        JOIN ROOM
                      ================================================= */
                    
                    socket.on("joinRoom", (roomId) => {
                    socket.join(roomId);

                                  // ==============================
                                  // 🔥 NEW ADDED
                                  // Responsible for:
                                  // - Tracking all live user rooms
                                  // - Allowing admin to see active users
                                  // - Enabling admin takeover feature
                                  // ==============================
                                  if (!activeRooms.has(roomId)) {
                                    activeRooms.set(roomId, {
                                      roomId,
                                      humanActive: false,
                                      requestedHuman: false
                                                           });
                                                                }

                    // ==============================
                    // 🔥 NEW ADDED
                    // Responsible for:
                    // - Sending live room list to admin panel
                    // - Updating dashboard in real-time
                    // ==============================
                    io.emit("roomsUpdate", Array.from(activeRooms.values()));

                    // Existing logic
                    socket.roomId = roomId;
                    console.log(`📌 Joined room: ${roomId}`);
                  });


                      /* =================================================
                        USER REQUESTS HUMAN
                      ================================================= */
                    socket.on("requestHuman", (roomId) => {

                    // ==============================
                    // 🔥 NEW ADDED
                    // Responsible for:
                    // - Marking that user requested human
                    // - Showing "Requested" status in admin dashboard
                    // ==============================
                    const room = activeRooms.get(roomId);
                    if (room) {
                      room.requestedHuman = true;
                    }

                    // ==============================
                    // 🔥 NEW ADDED
                    // Responsible for:
                    // - Updating admin panel live
                    // ==============================
                    io.emit("roomsUpdate", Array.from(activeRooms.values()));

                    console.log(`🙋 Human requested for room: ${roomId}`);

                    // Existing logic (keep this)
                    // Responsible for:
                    // - Notifying admin that a new request came
                    io.emit("newHumanRequest", roomId);
                  });


// ==============================
// 🔥 NEW ADDED EVENT
// Responsible for:
// - Admin force takeover
// - Connecting admin without user request
// - Switching room to human mode
// ==============================
// socket.on("adminTakeover", (roomId) => {

//   const room = activeRooms.get(roomId);
//   if (!room) return;

//   room.humanActive = true;

//   // Notify user
//   io.to(roomId).emit("humanAccepted");

//   // Update admin dashboard
//   io.emit("roomsUpdate", Array.from(activeRooms.values()));

//   console.log(`👨‍💼 Admin force takeover: ${roomId}`);
// });
socket.on("adminTakeover", (roomId) => {

  const room = activeRooms.get(roomId);
  if (!room) return;

  // ❗ DO NOTHING if already humanActive
  if (room.humanActive) return;

  room.humanActive = true;
  room.requestedHuman = false;

  io.to(roomId).emit("humanAccepted");
  io.emit("roomsUpdate", Array.from(activeRooms.values()));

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
                          // 🔥 NEW: Notify admin that this room has new activity
                              if (sender === "user") {
                                io.emit("roomActivity", roomId);
                              }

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
              // ==============================
                // 🔥 NEW ADDED
                // Responsible for:
                // - Removing offline user from activeRooms
                // - Preventing ghost users in admin dashboard
                // ==============================
                if (socket.roomId && activeRooms.has(socket.roomId)) {
                  activeRooms.delete(socket.roomId);
                }
              // ==============================
                // 🔥 NEW ADDED
                // Responsible for:
                // - Updating admin dashboard live
                // ==============================
              io.emit("roomsUpdate", Array.from(activeRooms.values()));

              });
  });

}
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";
import registerChatSocket from "./src/sockets/chat.socket.js";

dotenv.config();

/* ==============================
   CONNECT DATABASE
============================== */

await connectDB();

/* ==============================
   CREATE HTTP SERVER
============================== */

const server = http.createServer(app);

/* ==============================
   SOCKET INITIALIZATION
============================== */

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "https://amtf-dl8l.vercel.app",
      "https://amtf-dl8l-idhmzzf5j-abdul-farids-projects.vercel.app"
    ],
    credentials: true
  }
});

registerChatSocket(io);
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



















// import dotenv from "dotenv";
// dotenv.config();   // ✅ MUST BE BEFORE using process.env
// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";

// import { connectDB } from "./src/config/db.js";

// // Routes
// // import hospitalRoutes from "./src/modules/hospitals/hospital.routes.js";
// // import doctorRoutes from "./src/modules/doctors/doctor.routes.js";
// // import treatmentRoutes from "./src/modules/treatments/treatment.routes.js";
// import chatRoutes from "./src/modules/chat/chat.routes.js";

// dotenv.config();

// const app = express();

// /* -------- Middleware -------- */
// app.use(helmet());
// app.use(cors());
// app.use(express.json());
// app.use(morgan("dev"));


// /* -------------------- Middleware -------------------- */

// // app.use(cors({
// //   origin: ["http://localhost:3000", "null"],
// //   credentials: true
// // }));

// /* -------- Health Check -------- */
// // app.get("/", (req, res) => {
// //   res.status(200).json({
// //     success: true,
// //     message: "Medical Tourism AI API Running 🚀"
// //   });
// // });
// app.get("/", (req, res) => {
//   res.json({ check: "THIS IS NEW SERVER 999" });
// });

// /* -------- Routes -------- */
// // app.use("/api/hospitals", hospitalRoutes);
// // app.use("/api/doctors", doctorRoutes);
// // app.use("/api/treatments", treatmentRoutes);
// app.use("/api/chat", chatRoutes);

// /* -------- Database Connect & Server Start -------- */
// connectDB().then(() => {
//   const PORT = process.env.PORT || 5000;
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//   });
// });










// // npm install express mongoose dotenv cors helmet morgan openai

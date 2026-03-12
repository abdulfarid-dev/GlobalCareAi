import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import chatRoutes from "./modules/chat/chat.routes.js";
import adminRoutes from "./models/admin/admin.routes.js";
const app = express();
/* ==============================
   GLOBAL MIDDLEWARE
============================== */
// ✅ CORS FIRST
// app.use(cors({
//   origin: [
//     "http://localhost:3000",
//     "https://amtf-dl8l.vercel.app"
    
//   ],
//   credentials: true
// }));
app.use(cors({
  origin: true,
  credentials: true
}));
// Parse JSON
app.use(express.json());
// Parse Cookies
app.use(cookieParser());
/* ==============================
   ROUTES
============================== */
app.use("/api/chat", chatRoutes);
app.use("/api/admin", adminRoutes);
/* ==============================
   HEALTH CHECK
============================== */
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "API Running 🚀" });
});
export default app;
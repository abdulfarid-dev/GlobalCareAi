import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import chatRoutes from "./modules/chat/chat.routes.js";
import chatPageRoutes from "./modules/chat/chat.page.routes.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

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
app.get("/", (req, res) => {
  res.redirect("/chat");
});

app.use("/chat", chatPageRoutes);
app.use("/api/chat", chatRoutes);

/* ==============================
   HEALTH CHECK
============================== */
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "API Running 🚀" });
});
export default app;

import express from "express";
// import path from "path";
// import { fileURLToPath } from "url";

import chatRoutes from "./modules/chat/chat.routes.js";
// future routes
// import hospitalRoutes from "./modules/hospital/hospital.routes.js";
// import adminRoutes from "./modules/admin/admin.routes.js";

const app = express();
import cors from "cors";

/* ==============================
   FIX __dirname (ESM)
============================== */

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

/* ==============================
   MIDDLEWARE
============================== */
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://amtf-dl8l.vercel.app",
    "https://amtf-dl8l-idhmzzf5j-abdul-farids-projects.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());
// app.use(express.static(path.join(__dirname, "../public")));

/* ==============================
   ROUTES
============================== */

import cookieParser from "cookie-parser";
import adminRoutes from "./models/admin/admin.routes.js";

app.use(cookieParser());

app.use("/api/admin", adminRoutes);

app.use("/api/chat", chatRoutes);
// app.use("/api/hospital", hospitalRoutes);
// app.use("/api/admin", adminRoutes);

/* ==============================
   HEALTH CHECK
============================== */

app.get("/api/health", (req, res) => {
  res.json({ status: "API Running 🚀" });
});

export default app;

import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "../config/db.js";
import { ingestHospitals } from "../modules/chat/ingest.service.js";
import { ingestDoctors } from "../modules/chat/ingest.service.js";
import { ingestKnowledge } from "../modules/chat/ingest.service.js";


await connectDB();
await ingestHospitals();
await ingestDoctors()
await ingestKnowledge();

// console.log("ENV CHECK:", process.env.OPENAI_API_KEY);

process.exit();

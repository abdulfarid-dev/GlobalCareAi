import express from "express";
import { renderChatPage } from "./chat.controller.js";

const router = express.Router();

router.get("/", renderChatPage);

export default router;

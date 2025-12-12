import { Router } from "express";
import { askQuestions } from "../controllers/ask.controller.js";

const router = Router();

router.post("/chat", askQuestions);

export default router;

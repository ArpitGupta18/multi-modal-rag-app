import type { Request, Response } from "express";
import { askRAG } from "../services/agent.service.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

export const askQuestions = async (req: Request, res: Response) => {
	try {
		const { question, history = [] } = req.body;

		if (!question || typeof question !== "string")
			return res.status(400).json({ error: "Missing 'question' field" });

		const response = await askRAG(question, history);

		return res.json({
			answer: response,
		});
	} catch (error) {
		console.error("Chat endpoint error:", error);
		return res.status(500).json({
			error: "Internal server error in chat endpoint",
			details: (error as Error)?.message,
		});
	}
};

import {
	ChatGoogleGenerativeAI,
	GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai";
import {
	CHAT_MODEL_NAME,
	EMBEDDING_MODEL_NAME,
	GOOGLE_API_KEY,
} from "../config/env.js";

export const chatModel = new ChatGoogleGenerativeAI({
	apiKey: GOOGLE_API_KEY,
	model: CHAT_MODEL_NAME,
	temperature: 0,
	streaming: false,
});

export const embeddingModel = new GoogleGenerativeAIEmbeddings({
	apiKey: GOOGLE_API_KEY,
	model: EMBEDDING_MODEL_NAME,
});

import axios from "axios";
import { type ChatMessage } from "../types/chat";

const BASE_URL = "http://localhost:4000";

export const askAgent = async (question: string, history: ChatMessage[]) => {
	const res = await axios.post(`${BASE_URL}/chat`, {
		question,
		history,
	});

	return res.data.answer;
};

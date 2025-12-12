import { useState, useEffect } from "react";
import { type ChatMessage } from "../types/chat";

export const useChatHistory = () => {
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		const saved = localStorage.getItem("rag_chat_history");
		if (saved) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setMessages(JSON.parse(saved));
		}
		setLoaded(true);
	}, []);

	useEffect(() => {
		if (loaded) {
			localStorage.setItem("rag_chat_history", JSON.stringify(messages));
		}
	}, [messages, loaded]);

	return { messages, setMessages, loaded };
};

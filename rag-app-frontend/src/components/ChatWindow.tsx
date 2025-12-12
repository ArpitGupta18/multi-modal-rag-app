import { useEffect, useRef, useState } from "react";
import { askAgent } from "../api/chat";
import { useChatHistory } from "../hooks/useChatHistory";
import ReactMarkdown from "react-markdown";
import type { ChatMessage } from "../types/chat";

// Typing indicator component
const TypingIndicator = () => {
	return (
		<div className="self-start bg-gray-800 text-gray-300 border border-gray-700 px-4 py-2 rounded-2xl max-w-[75%] shadow-sm flex gap-1">
			<span className="animate-bounce">•</span>
			<span className="animate-bounce delay-150">•</span>
			<span className="animate-bounce delay-300">•</span>
		</div>
	);
};

const ChatWindow = () => {
	const { messages, setMessages, loaded } = useChatHistory();
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(false);
	const [isTyping, setIsTyping] = useState(false);

	const messagesEndRef = useRef<HTMLDivElement | null>(null);

	// Auto-scroll to the bottom
	useEffect(() => {
		if (messagesEndRef.current) {
			messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
		}
	}, [messages, isTyping, loaded]);

	const sendMessage = async () => {
		if (!input.trim()) return;

		const userMsg: ChatMessage = {
			id: crypto.randomUUID(),
			role: "human",
			content: input,
		};

		setMessages([...messages, userMsg]);
		setInput("");

		// Start typing animation
		setIsTyping(true);
		setLoading(true);

		const answer = await askAgent(input, [...messages, userMsg]);

		const botMsg: ChatMessage = {
			id: crypto.randomUUID(),
			role: "system",
			content: answer,
		};

		setMessages((prev) => [...prev, botMsg]);

		// Stop typing animation
		setIsTyping(false);
		setLoading(false);
	};

	if (!loaded) {
		return <div className="text-white p-4">Loading chat history...</div>;
	}

	return (
		<div className="p-4 bg-gray-900 text-white rounded-lg flex flex-col h-[820px]">
			<div className="flex-1 overflow-y-auto border border-gray-800 p-3 rounded-lg flex flex-col gap-3">
				{messages.map((m) => (
					<div
						key={m.id}
						className={`px-4 py-2 rounded-2xl max-w-[75%] leading-relaxed shadow-sm break-words ${
							m.role === "human"
								? "self-end bg-blue-600 text-white"
								: "self-start bg-gray-800 text-gray-200 border border-gray-700"
						}`}
					>
						<ReactMarkdown
							components={{
								p: (props) => (
									<p
										className="my-1 text-gray-200 whitespace-pre-wrap"
										{...props}
									/>
								),
								strong: (props) => (
									<strong
										className="font-semibold text-white"
										{...props}
									/>
								),
								li: (props) => (
									<li
										className="ml-5 list-disc text-gray-200"
										{...props}
									/>
								),
								code: (props) => (
									<code
										className="bg-gray-900 border border-gray-700 px-2 py-1 rounded-lg text-sm font-mono"
										{...props}
									/>
								),
								pre: ({ children }) => (
									<pre className="bg-gray-900 border border-gray-700 p-3 rounded-lg my-2 overflow-x-auto text-gray-100">
										{children}
									</pre>
								),
							}}
						>
							{m.content}
						</ReactMarkdown>
					</div>
				))}

				{/* TYPING ANIMATION */}
				{isTyping && <TypingIndicator />}

				{/* AUTO-SCROLL ANCHOR */}
				<div ref={messagesEndRef} />
			</div>

			{/* INPUT AREA */}
			<div className="flex gap-2 mt-4">
				<input
					className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
					placeholder="Ask something…"
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={(e) => e.key === "Enter" && sendMessage()}
				/>
				<button
					className="bg-blue-600 px-4 py-2 rounded disabled:bg-gray-700"
					onClick={sendMessage}
					disabled={loading}
				>
					{loading ? "..." : "Send"}
				</button>
			</div>
		</div>
	);
};

export default ChatWindow;

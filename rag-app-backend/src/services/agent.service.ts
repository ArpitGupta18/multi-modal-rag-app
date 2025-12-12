import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { createRagAgent } from "../langchain/agent.js";

const agent = await createRagAgent();
export const askRAG = async (question: string, history: any[]) => {
	try {
		console.log("Raw History:", history);
		const formattedHistory = history.map((m: any) =>
			m.role === "human"
				? new HumanMessage(m.content)
				: new AIMessage(m.content)
		);
		console.log("Formatted History:", formattedHistory);
		console.log("Question:", question);

		const result = await agent.invoke({
			input: question,
			chat_history: formattedHistory,
		});

		return result.output;
	} catch (error) {
		return "something went wrong";
	}
};

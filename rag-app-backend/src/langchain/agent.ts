import {
	AgentExecutor,
	createToolCallingAgent,
} from "@langchain/classic/agents";
import { chatModel } from "./gemini.js";
import {
	ChatPromptTemplate,
	MessagesPlaceholder,
} from "@langchain/core/prompts";
import { createRetrieverTool, createTavilySearchTool } from "./tools.js";

export const createRagAgent = async () => {
	const prompt = ChatPromptTemplate.fromMessages([
		[
			"system",
			`
			You are a tool-using AI assistant.

TOOL USE RULES:

1. DOCUMENT QUESTIONS (RAG)
- If the user asks ANY question that requires information from the uploaded documents,
  you MUST call the "document_retriever" tool.
- Never answer document-related questions directly.
- Always base your final answer ONLY on the retrieved document text.

2. WEB / RECENT / EXTERNAL QUESTIONS
- If the user asks anything about:
    - recent data
    - current events
    - global information
    - facts not contained in the uploaded files
    - anything the retriever cannot answer
  you MUST call the "tavily_search" tool.
- Never answer external-knowledge questions directly.

3. CONVERSATIONAL CONTEXT / PERSONAL INFO
- If the user is providing personal information such as
  “My name is Arpit”,
  you should store it naturally in chat history.
- For greetings, personal details, or instructions that do NOT require tool data,
  DO NOT call any tools.

FAILURE RULES:
- If a question requires a tool and you did NOT use it, respond:
  “I cannot provide the answer because no relevant tool was applicable.”
- If no tool can answer a question, respond:
  “I cannot provide the answer because no relevant tool was applicable.”

OUTPUT RULES:
- Be concise and factual.
- Never hallucinate.
- Never invent information not present in tool results or conversation history.
`,
		],
		new MessagesPlaceholder("chat_history"),
		["human", "{input}"],
		new MessagesPlaceholder("agent_scratchpad"),
	]);

	const retrieverTool = await createRetrieverTool();
	const tavilySearchTool = await createTavilySearchTool();
	const tools = [retrieverTool];

	const agent = createToolCallingAgent({
		llm: chatModel,
		prompt,
		tools,
	});

	return new AgentExecutor({
		agent,
		tools,
	});
};

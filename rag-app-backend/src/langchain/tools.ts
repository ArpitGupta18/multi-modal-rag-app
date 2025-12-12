import { DynamicTool } from "@langchain/core/tools";
import { getRetriever } from "../services/retriever.service.js";
import { TavilySearch } from "@langchain/tavily";

export const createRetrieverTool = async () => {
	const retriever = await getRetriever();

	return new DynamicTool({
		name: "document_retriever",
		description:
			"Use this tool to retrieve relevant information from the uploaded documents stored in ChromaDB.",
		func: async (query: string) => {
			const docs = await retriever.invoke(query);

			return docs.map((d) => d.pageContent).join("\n\n");
		},
	});
};

export const createTavilySearchTool = async () => {
	return new TavilySearch();
};

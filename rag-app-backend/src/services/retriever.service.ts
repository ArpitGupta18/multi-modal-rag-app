import { Chroma } from "@langchain/community/vectorstores/chroma";
import { CHROMA_URL, COLLECTION_NAME } from "../config/env.js";
import { embeddingModel } from "../langchain/gemini.js";

const getVectorStore = async () => {
	try {
		const vectorStore = await Chroma.fromExistingCollection(
			embeddingModel,
			{
				collectionName: COLLECTION_NAME,
				url: CHROMA_URL,
				numDimensions: 768,
			}
		);

		return vectorStore;
	} catch (error) {
		console.error("Error loading collection:", error);
	}
};

export const getRetriever = async (k: number = 5) => {
	const vectorStore = await getVectorStore();

	const retriever = vectorStore?.asRetriever({
		k,
		searchType: "similarity",
	})!;
	return retriever;
};

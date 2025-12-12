import { embeddingModel } from "../langchain/gemini.js";
import type { DocsType } from "../types/file.types.js";

export const embeddingService = async (docs: DocsType[], filename: string) => {
	const texts = docs.map((doc) => doc.pageContent);

	const vectors = await embeddingModel.embedDocuments(texts);

	const embeddingObjs = docs.map((doc, i) => {
		return {
			id: `${filename}-${i + 1}`,
			embedding: vectors[i],
			document: doc.pageContent,
			metadata: doc.metadata,
		};
	});

	return embeddingObjs;
};

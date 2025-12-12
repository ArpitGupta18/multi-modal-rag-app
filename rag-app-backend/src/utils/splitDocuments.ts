import { RecursiveCharacterTextSplitter } from "@langchain/classic/text_splitter";
import type { Document } from "@langchain/core/documents";

const splitter = new RecursiveCharacterTextSplitter({
	chunkSize: 500,
	chunkOverlap: 100,
});

export const splitDocuments = async (
	docs: Document<Record<string, any>>[]
): Promise<Document<Record<string, any>>[]> => {
	return await splitter.splitDocuments(docs);
};

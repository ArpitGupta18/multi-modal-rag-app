import { ChromaClient, type Collection } from "chromadb";
import { CHROMA_URL, COLLECTION_NAME } from "../config/env.js";
import type { EmbeddingObjType } from "../types/file.types.js";

export const chromaClient = new ChromaClient({
	path: CHROMA_URL,
});

let collection: Collection | null = null;

export const getVectorStore = async () => {
	collection = await chromaClient.getOrCreateCollection({
		name: COLLECTION_NAME,
	});

	return collection;
};

export const addDocumentToVectorStore = async (emb: EmbeddingObjType[]) => {
	const collection = await getVectorStore();

	const ids = emb.map((e) => e.id);
	const documents = emb.map((e) => e.document);
	const embeddings = emb.map((e) => (e.embedding ? e.embedding : []));
	const metadatas = emb.map((e) => e.metadata);

	await collection.add({
		ids,
		documents,
		embeddings: embeddings,
		metadatas,
	});

	console.log("Added 1 to chroma");
};

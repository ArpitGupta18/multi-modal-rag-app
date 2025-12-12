import type {
	DocsType,
	EmbeddingObjType,
	FileType,
} from "../types/file.types.js";
import { detectFileType } from "../utils/detectFileType.js";
import { addDocumentToVectorStore } from "../vectorstore/chroma.js";
import { embeddingService } from "./embedding.service.js";
import {
	csvLoader,
	docxLoader,
	pdfLoader,
	textLoader,
} from "./loader.service.js";

export const ingestService = async (file: FileType) => {
	try {
		const fileName = file.originalName;
		const fileType = detectFileType(fileName);
		let docs: DocsType[];
		let emb: EmbeddingObjType[];
		switch (fileType) {
			case "pdf":
				docs = await pdfLoader(fileName);
				emb = await embeddingService(docs, fileName);
				await addDocumentToVectorStore(emb);
				break;
			case "docx":
				docs = await docxLoader(fileName);
				emb = await embeddingService(docs, fileName);
				await addDocumentToVectorStore(emb);
				break;
			case "csv":
				docs = await csvLoader(fileName);
				emb = await embeddingService(docs, fileName);
				await addDocumentToVectorStore(emb);
				break;
			case "txt":
				docs = await textLoader(fileName);
				emb = await embeddingService(docs, fileName);
				await addDocumentToVectorStore(emb);
				break;
			default:
				throw new Error("Couldn't find the file type");
		}
	} catch (error) {
		const err = error as Error;
		console.error(err.message);
	}
};

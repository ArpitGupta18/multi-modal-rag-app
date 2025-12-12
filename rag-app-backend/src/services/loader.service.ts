import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { CSVLoader } from "@langchain/community/document_loaders/fs/csv";
import { DocxLoader } from "@langchain/community/document_loaders/fs/docx";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { formatSplittedDocuments } from "../utils/formatSplittedDocuments.js";
import { getFilePath } from "../utils/getFilePath.js";
import { splitDocuments } from "../utils/splitDocuments.js";

export const pdfLoader = async (fileName: string) => {
	// Return Absolute path of the file stored
	const filePath = getFilePath(fileName);
	const loader = new PDFLoader(filePath);

	const docs = await loader.load();

	// Split the document into multiple chunks
	const splittedDocs = await splitDocuments(docs);
	const formattedDocs = await formatSplittedDocuments(splittedDocs);

	return formattedDocs;
};

export const csvLoader = async (fileName: string) => {
	const filePath = getFilePath(fileName);
	const loader = new CSVLoader(filePath);

	const docs = await loader.load();

	const formattedDocs = await formatSplittedDocuments(docs);

	return formattedDocs;
};

export const docxLoader = async (fileName: string) => {
	const filePath = getFilePath(fileName);
	const loader = new DocxLoader(filePath);

	const docs = await loader.load();

	const splittedDocs = await splitDocuments(docs);
	const formattedDocs = await formatSplittedDocuments(splittedDocs);

	return formattedDocs;
};

export const textLoader = async (fileName: string) => {
	const filePath = getFilePath(fileName);
	const loader = new TextLoader(filePath);

	const docs = await loader.load();

	const splittedDocs = await splitDocuments(docs);
	const formattedDocs = await formatSplittedDocuments(splittedDocs);

	return formattedDocs;
};

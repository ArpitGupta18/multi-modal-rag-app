import type { Document } from "@langchain/core/documents";

export const formatSplittedDocuments = async (
	splittedDocs: Document<Record<string, any>>[]
) => {
	return splittedDocs.map((doc, index) => ({
		pageContent: doc.pageContent,
		metadata: {
			source: doc.metadata?.source || "",
			page:
				doc.metadata?.page ||
				doc.metadata?.loc?.pageNumber ||
				index + 1,
			type: doc.metadata?.type || "unknown",
		},
		index: index + 1,
	}));
};

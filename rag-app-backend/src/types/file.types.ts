export interface FileType {
	originalName: string;
	fileName: string;
	mimeType: string;
	size: number;
}

export interface DocsType {
	pageContent: string;
	metadata: Record<string, any>;
	index: number;
}

export interface EmbeddingObjType {
	id: string;
	embedding: number[] | undefined;
	document: string;
	metadata: Record<string, any>;
}

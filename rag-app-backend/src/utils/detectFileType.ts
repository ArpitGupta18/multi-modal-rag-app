export function detectFileType(fileName: string): string {
	if (!fileName || typeof fileName !== "string") {
		return "unknown";
	}

	const ext = fileName.split(".").pop()?.toLowerCase();

	switch (ext) {
		case "pdf":
			return "pdf";
		case "docx":
			return "docx";
		case "csv":
			return "csv";
		case "txt":
			return "txt";
		default:
			return "unknown";
	}
}

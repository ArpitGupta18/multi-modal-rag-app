import path from "path";

export const getFilePath = (fileName: string) => {
	return path.join(process.cwd(), "uploads", fileName);
};

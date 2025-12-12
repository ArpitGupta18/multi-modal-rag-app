import { type Request, type Response } from "express";
import { detectFileType } from "../utils/detectFileType.js";
import {
	csvLoader,
	docxLoader,
	pdfLoader,
	textLoader,
} from "../services/loader.service.js";
import { ingestService } from "../services/ingest.service.js";

export const processFileUpload = async (req: Request, res: Response) => {
	try {
		if (!req.files || req.files.length === 0) {
			return res.status(400).json({
				message: "No files were uploaded",
			});
		}

		const files = (req.files as Express.Multer.File[]).map(
			(file: Express.Multer.File) => ({
				originalName: file.originalname,
				fileName: file.filename,
				mimeType: file.mimetype,
				size: file.size,
			})
		);

		for (let file of files) {
			ingestService(file);
			// const fileName = file.originalName;
			// const fileType = detectFileType(fileName);

			// if (fileType === "pdf") pdfLoader(fileName);
			// else if (fileType === "docx") docxLoader(fileName);
			// else if (fileType === "csv") csvLoader(fileName);
			// else if (fileType === "txt") textLoader(fileName);
		}

		return res.json({
			ok: true,
			message: "Files uploaded successfully",
			files,
		});
	} catch (error) {
		const err = error as Error;
		return res.status(500).json({
			message: "Upload failed",
			error: err.message,
		});
	}
};

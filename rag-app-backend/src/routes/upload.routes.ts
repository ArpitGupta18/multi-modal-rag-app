import { Router } from "express";
import multer from "multer";
import { processFileUpload } from "../controllers/upload.controller.js";

const router = Router();

// Uploading file to uploads folder in disk
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "uploads/");
	},

	filename: (req, file, cb) => {
		cb(null, file.originalname);
	},
});

// Setting the file size to 20MB for each file
export const upload = multer({
	storage,
	limits: { fileSize: 20 * 1024 * 1024 },
});

router.post("/upload", upload.array("multipleFiles", 5), processFileUpload);

export default router;

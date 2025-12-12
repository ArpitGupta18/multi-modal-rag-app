import axios from "axios";

const BASE_URL = "http://localhost:4000";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const uploadFiles = async (files: File[]): Promise<any> => {
	const formData = new FormData();

	files.forEach((file) => formData.append("multipleFiles", file));

	const res = await axios.post(`${BASE_URL}/upload`, formData, {
		headers: { "Content-Type": "multipart/form-data" },
	});

	return res.data;
};

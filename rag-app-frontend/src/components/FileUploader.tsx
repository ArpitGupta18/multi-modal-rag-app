/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { uploadFiles } from "../api/upload";
import { UploadCloud, Trash2 } from "lucide-react";

const FileUploader = () => {
	const MAX_FILES = 5;

	const [selected, setSelected] = useState<File[]>([]);
	const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
	const [uploading, setUploading] = useState(false);

	// Load persisted uploaded files on mount
	useEffect(() => {
		const saved = localStorage.getItem("uploaded_docs");
		if (saved) {
			try {
				const parsed = JSON.parse(saved);
				setUploadedFiles(parsed);
			} catch {
				console.error("Failed to parse uploaded_docs");
			}
		}
	}, []);

	// Save upload result to UI + LocalStorage exactly once
	const handleUpload = async () => {
		if (selected.length === 0) return;

		setUploading(true);

		const result = await uploadFiles(selected);

		// Persist correct structure: [{ filename, originalName }]
		setUploadedFiles(result.files);
		localStorage.setItem("uploaded_docs", JSON.stringify(result.files));

		setSelected([]);
		setUploading(false);
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newFiles = Array.from(e.target.files || []);
		const combined = [...selected, ...newFiles];

		if (combined.length > MAX_FILES) {
			alert(`Maximum ${MAX_FILES} files allowed.`);
			return;
		}
		setSelected(combined);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		const newFiles = Array.from(e.dataTransfer.files);
		const combined = [...selected, ...newFiles];

		if (combined.length > MAX_FILES) {
			alert(`Maximum ${MAX_FILES} files allowed.`);
			return;
		}
		setSelected(combined);
	};

	const removeSelected = (index: number) => {
		setSelected(selected.filter((_, i) => i !== index));
	};

	return (
		<div className="p-6 bg-[#0b0f19] text-white rounded-xl shadow-lg border border-gray-700">
			<h2 className="text-xl font-semibold mb-4">Upload Documents</h2>

			{/* Drag-and-drop area */}
			<div
				onDrop={handleDrop}
				onDragOver={(e) => e.preventDefault()}
				className="w-full border-2 border-dashed border-gray-600 hover:border-blue-500 transition-all rounded-xl p-6 text-center cursor-pointer bg-[#111827] mb-4"
				onClick={() => document.getElementById("fileInput")?.click()}
			>
				<UploadCloud className="mx-auto mb-2 text-gray-300" size={40} />
				<p className="text-gray-300">Drag & Drop files here</p>
				<p className="text-gray-500 text-sm mt-1">or click to select</p>

				<input
					id="fileInput"
					type="file"
					multiple
					className="hidden"
					onChange={handleFileSelect}
				/>
			</div>

			{/* Selected files before upload */}
			{selected.length > 0 && (
				<div className="mb-4">
					<h4 className="text-gray-300 font-medium mb-2">
						Files to Upload:
					</h4>

					<div className="space-y-2">
						{selected.map((file, index) => (
							<div
								key={index}
								className="flex justify-between items-center bg-gray-800 p-3 rounded-lg"
							>
								<span>{file.name}</span>
								<button
									onClick={() => removeSelected(index)}
									className="text-red-400 hover:text-red-500"
								>
									<Trash2 size={18} />
								</button>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Upload button */}
			<button
				onClick={handleUpload}
				disabled={uploading || selected.length === 0}
				className={`w-full py-2 rounded-lg mt-2 text-lg font-medium transition-colors 
        ${
			uploading || selected.length === 0
				? "bg-gray-700 cursor-not-allowed"
				: "bg-blue-600 hover:bg-blue-700"
		}`}
			>
				{uploading ? "Uploading..." : "Upload"}
			</button>

			{/* Uploaded files (persistent) */}
			{uploadedFiles.length > 0 && (
				<div className="mt-6 bg-gray-900 p-4 rounded-lg border border-gray-700">
					<h4 className="text-gray-300 font-medium mb-2">
						Uploaded Files:
					</h4>

					<ul className="space-y-1 text-green-400">
						{uploadedFiles.map((f: any, index: number) => (
							<li key={index}>• {f.originalName}</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
};

export default FileUploader;

import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT;
export const SERVER_URL = process.env.SERVER_URL;
export const CHROMA_URL: string = process.env.CHROMA_URL as string;

export const GOOGLE_API_KEY: string = process.env.GOOGLE_API_KEY as string;
export const CHAT_MODEL_NAME: string = process.env.CHAT_MODEL_NAME as string;
export const EMBEDDING_MODEL_NAME: string = process.env.EMBEDDING_MODEL_NAME!;

export const COLLECTION_NAME: string = process.env.COLLECTION_NAME as string;

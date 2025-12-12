export type Role = "human" | "system";

export interface ChatMessage {
	id: string;
	role: Role;
	content: string;
}

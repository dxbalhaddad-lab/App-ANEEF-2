
export interface Photo {
  id: string;
  url: string;
  category: string;
  title: string;
  description: string;
}

export interface AssistantMessage {
  role: 'user' | 'assistant';
  content: string;
}

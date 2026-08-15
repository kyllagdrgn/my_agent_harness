// Core types for the agent harness

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: Date;
}

export interface ToolResult {
  toolName: string;
  input: unknown;
  output: unknown;
  error?: string;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ContextWindow {
  messages: Message[];
  maxMessages?: number;
  trimStrategy: 'fifo' | 'summary';
}

export interface MemoryEntry {
  id: string;
  content: string;
  type: 'short-term' | 'long-term';
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// export interface AgentState {
//   context: ContextWindow;
//   memory: MemoryStore;
//   activeTools: ToolRegistry;
//   conversationId: string;
// }
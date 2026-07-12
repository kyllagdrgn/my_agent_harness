import type { Message } from '../types.js';

/**
 * Abstract interface for LLM providers.
 * Phase 1: Start with one provider (e.g., OpenAI-compatible API or Ollama)
 */
export interface LlmClient {
  model: string;

  /** Send messages and get a response */
  sendMessage(messages: Message[]): Promise<string>;

  /** Send messages and return tool calls if any */
  sendMessageWithToolSupport(
    messages: Message[]
  ): Promise<{ content: string | null; toolCalls?: ToolCall[] }>;

  /** Get model info/status */
  getModelInfo(): { name: string; provider: string };
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}
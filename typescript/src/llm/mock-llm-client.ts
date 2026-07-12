import type { Message } from '../types.js';
import type { LlmClient, ToolCall } from './llm-client.js';

/**
 * Simple mock LLM client for testing during Phase 1.
 * Swap this out when connecting to an actual provider (OpenAI, Ollama, etc.)
 */
export class MockLlmClient implements LlmClient {
  model = 'mock-model-v1';

  async sendMessage(messages: Message[]): Promise<string> {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');

    if (!lastUserMessage) {
      return 'No user message found.';
    }

    // Simple echo response for testing
    return `[Mock Response] You said: "${lastUserMessage.content}"`;
  }

  async sendMessageWithToolSupport(
    messages: Message[]
  ): Promise<{ content: string | null; toolCalls?: ToolCall[] }> {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');

    if (!lastUserMessage) {
      return { content: 'No user message found.' };
    }

    // For testing, return a mock tool call if the message contains "search"
    if (lastUserMessage.content.toLowerCase().includes('search')) {
      return {
        content: null,
        toolCalls: [
          {
            id: 'tool-call-1',
            name: 'web_search',
            arguments: { query: lastUserMessage.content },
          },
        ],
      };
    }

    return { content: `[Mock Response] Handled: "${lastUserMessage.content}"` };
  }

  getModelInfo(): { name: string; provider: string } {
    return { name: this.model, provider: 'mock' };
  }
}
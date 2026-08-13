# My Agent Harness - Project Plan

**Duration:** 8 weeks (40-60 hours total at 2-4 hours/day)
**Target Completion:** Mid-October 2026
**Status:** Active Development

---

## Project Overview

Build a fully functional AI agent harness with local LLM support (Ollama), context management, memory systems, and a tool execution framework. By week 8, you'll have a working personal assistant foundation that safely integrates external tools.

**Key Principle:** Learn by doing. Each phase builds on the previous with working, testable code.

---

## Weekly Breakdown

### Week 1: Foundation Setup & LLM Integration (Days 1-5)
**Goal:** Get a working LLM client and basic chat loop
**Daily Tasks:**

**Day 1 (2-3 hrs): TypeScript & Project Structure**
- [ ] Verify Node.js 26+ and install dependencies
- [ ] Set up development environment (dev mode with tsx)
- [ ] Create `/src/index.ts` entry point
- [ ] Add `.gitignore`, `.env.example`, basic logging setup
- [ ] First working build & run test

**Research:**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/nodejs-logging/)

**Day 2 (2-3 hrs): Ollama Integration**
- [ ] Install/verify Ollama locally
- [ ] Test Ollama API (typically on http://localhost:11434)
- [ ] Create `LLMClient` interface and `OllamaClient` implementation
- [ ] Add model selection (default to `mistral` or `neural-chat`)
- [ ] Test with simple text prompt

**Research:**
- [Ollama API Docs](https://github.com/ollama/ollama/blob/main/docs/api.md)
- [Ollama Model Selection Guide](https://ollama.ai/library)
- [JavaScript/Ollama Integration](https://github.com/ollama/ollama-js)

**Day 3 (2-3 hrs): Message Types & Context Manager Foundation**
- [ ] Finalize `Message`, `ContextWindow`, `MemoryEntry` types
- [ ] Complete `ContextManager` implementation:
  - Constructor with `maxMessages` param
  - `addMessage()` method
  - `getContext()` returns trimmed messages
  - `trim()` with FIFO strategy
- [ ] Write 3-4 unit tests for ContextManager

**Research:**
- [Context Window Management in LLMs](https://www.deeplearningbook.org/contents/rnn.html) (focus on practical limits)
- [Conversation Design Patterns](https://huggingface.co/docs/transformers/main/en/task_summary#conversational)

**Day 4 (2-3 hrs): Basic Chat Loop**
- [ ] Create `Agent` class that orchestrates:
  - Takes user message
  - Adds to context via ContextManager
  - Calls Ollama LLMClient
  - Returns response
- [ ] Build CLI interface (readline-based for now)
- [ ] Create `/examples/simple-chat.ts` demo
- [ ] Test end-to-end: user input → LLM response

**Research:**
- [Agent Design Patterns](https://www.anthropic.com/research/building-effective-agents)
- [ReAct Pattern Introduction](https://arxiv.org/abs/2210.03629)

**Day 5 (2-3 hrs): Testing & Documentation**
- [ ] Write unit tests for Agent class
- [ ] Add TSDoc comments to all public methods
- [ ] Create `GETTING_STARTED.md` for local dev
- [ ] Commit Week 1 work with meaningful messages
- [ ] Ensure `npm run build && npm start` works end-to-end

**Deliverable:** A working TypeScript project that can take user input, send to Ollama, and return responses.

---

### Week 2: Memory & Tool Framework (Days 6-10)
**Goal:** Implement memory systems and tool execution foundation
**Daily Tasks:**

**Day 6 (2-3 hrs): Memory Store Implementation**
- [ ] Create `MemoryStore` class with:
  - `addEntry(content, type: 'short-term' | 'long-term')`
  - `searchByTag(tag)` → retrieves relevant memories
  - `summarizeMemories()` → returns top N memories for context
  - In-memory storage (no persistence yet)
- [ ] Integrate `MemoryStore` into `AgentState`
- [ ] Write tests for memory add/retrieve

**Research:**
- [Memory Types in LLM Agents](https://lilianweng.github.io/posts/2023-12-29-llm-patterns/#memory)
- [RAG Pattern Fundamentals](https://www.pinecone.io/learn/retrieval-augmented-generation/)

**Day 7 (2-3 hrs): Tool Registry & Types**
- [ ] Create `Tool` interface:
  ```typescript
  interface Tool {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
    execute(args: unknown): Promise<ToolResult>;
  }
  ```
- [ ] Create `ToolRegistry` class:
  - `register(tool: Tool)`
  - `list()` → for LLM context
  - `execute(toolName, args)`
- [ ] Create `MockCalculator` tool as example
- [ ] Write registry tests

**Research:**
- [OpenAI Function Calling Schema](https://platform.openai.com/docs/guides/function-calling)
- [Tool Use in Agents](https://www.anthropic.com/research/tool-use)

**Day 8 (2-3 hrs): LLM Tool Invocation**
- [ ] Add `MockLLMClient` that can return tool calls
- [ ] Create response parser to extract tool calls from LLM output
- [ ] Implement agent loop:
  - Check if response contains tool calls
  - Execute tools via registry
  - Re-add results to context
  - Get follow-up response from LLM
- [ ] Test with MockCalculator (e.g., "What is 5+5?")

**Research:**
- [Chain of Thought Prompting](https://arxiv.org/abs/2201.11903)
- [Tool Use Prompt Engineering](https://docs.anthropic.com/en/docs/build-a-chatbot-with-claude)

**Day 9 (2-3 hrs): State Serialization & Persistence**
- [ ] Create `StateSerializer` to:
  - Save conversation to JSON (messages + memory)
  - Load conversation from JSON
  - Generate summary of long conversations
- [ ] Add `ConversationManager` to load/save sessions by ID
- [ ] Test save/load cycle

**Research:**
- [JSON Schema Validation](https://json-schema.org/understanding-json-schema/)
- [Conversation State Management](https://www.anthropic.com/research/multi-turn-conversations)

**Day 10 (2-3 hrs): Error Handling & Polish**
- [ ] Add try-catch in Agent loop with graceful error responses
- [ ] Create error types (`LLMError`, `ToolError`, `ContextError`)
- [ ] Add validation for tool parameters
- [ ] Write integration test: create conversation → add message → execute tool → save state
- [ ] Commit Week 2 work

**Deliverable:** A working agent with memory, tool registry, and multi-turn conversations with tool use.

---

### Week 3: First Integrations & Token Management (Days 11-15)
**Goal:** Add token counting, real integrations, and evaluation framework
**Daily Tasks:**

**Day 11 (2-3 hrs): Token Counting**
- [ ] Research token counting library (e.g., `js-tiktoken`)
- [ ] Create `TokenCounter` class:
  - Count tokens in a message
  - Estimate remaining context window
  - Warn when approaching limits
- [ ] Integrate into ContextManager
- [ ] Add token logging to each message

**Research:**
- [Token Counting Approaches](https://platform.openai.com/tokenizer)
- [Context Window Management](https://www.anthropic.com/research/claude-3-family)

**Day 12 (2-3 hrs): File System Tool**
- [ ] Create `FileSystemTool`:
  - `readFile(path, maxLines?)`
  - `writeFile(path, content)` (with safety checks)
  - `listDirectory(path)`
  - Restrict to workspace directory only
- [ ] Add to registry
- [ ] Test: "What's in my project root?"

**Research:**
- [Security Best Practices for Tool Use](https://docs.anthropic.com/en/docs/build-a-chatbot-with-claude)

**Day 13 (2-3 hrs): Web Search Mock Tool**
- [ ] Create `WebSearchTool`:
  - Mock implementation (returns hardcoded results for now)
  - Returns structured results: title, snippet, URL
  - Limits results to 5
- [ ] Integrate with agent
- [ ] Test: "Search for TypeScript best practices"

**Research:**
- [Search API Integration Patterns](https://www.anthropic.com/research/retrieval-augmented-generation)

**Day 14 (2-3 hrs): Evaluation Framework Setup**
- [ ] Create `/tests/evaluation/` directory
- [ ] Write test scenarios in plain language:
  - Scenario 1: "Agent can perform calculation"
  - Scenario 2: "Agent can read files"
  - Scenario 3: "Agent memory persists across turns"
  - Scenario 4: "Agent knows its limitations"
- [ ] Create evaluation runner that scores Pass/Fail/Partial
- [ ] Run evaluations manually and document results

**Research:**
- [LLM Evaluation Patterns](https://huggingface.co/blog/llm-evaluation)
- [Agent Reliability Testing](https://arxiv.org/abs/2303.16904)

**Day 15 (2-3 hrs): Logging Framework & Observability**
- [ ] Create structured logging:
  - Message logs (input/output)
  - Tool execution logs
  - Error logs with stack traces
  - Performance metrics (latency, token count)
- [ ] Add log levels (debug, info, warn, error)
- [ ] Create JSON log format for machine parsing
- [ ] Test: run conversation and review logs

**Deliverable:** Agent with token awareness, file system access, mock search, and evaluation framework.

---

### Week 4: Architecture Consolidation & Testing (Days 16-20)
**Goal:** Solidify architecture and create comprehensive tests
**Daily Tasks:**

**Day 16 (2-3 hrs): Refactor Core Architecture**
- [ ] Review codebase for consistency
- [ ] Create architectural diagram in README
- [ ] Move common patterns into base classes
- [ ] Add interfaces for extensibility (pluggable LLM, tools, memory)
- [ ] Ensure separation of concerns

**Research:**
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

**Day 17 (2-3 hrs): Integration Tests**
- [ ] Create test suite that runs full scenarios:
  - Multi-turn conversation with tool use
  - Context trimming at max messages
  - Memory retrieval and update
  - Error recovery
- [ ] Use `vitest` for fast iteration
- [ ] Aim for 70%+ code coverage

**Research:**
- [Jest/Vitest Best Practices](https://vitest.dev/guide/testing-types.html)

**Day 18 (2-3 hrs): Performance Optimization**
- [ ] Profile token counting performance
- [ ] Optimize context window trimming (use array operations efficiently)
- [ ] Cache memory summaries
- [ ] Benchmark LLM response times
- [ ] Document performance targets

**Research:**
- [Node.js Profiling](https://nodejs.org/en/docs/guides/simple-profiling/)

**Day 19 (2-3 hrs): Documentation & Examples**
- [ ] Write `/docs/architecture.md`:
  - Data flow diagram
  - Component responsibilities
  - Extension points for future integrations
- [ ] Create `/examples/`:
  - `calculator-agent.ts` (uses math tools)
  - `file-reader-agent.ts` (uses file tools)
  - `multi-step-agent.ts` (chains tool calls)
- [ ] Add TypeDoc generation

**Research:**
- [Good API Documentation Examples](https://platform.openai.com/docs)

**Day 20 (2-3 hrs): Week 4 Wrap & Planning**
- [ ] Run full evaluation suite
- [ ] Address any failures with small targeted fixes
- [ ] Commit and tag `v0.2.0`
- [ ] Write progress summary
- [ ] Plan next phase (integrations)

**Deliverable:** Solid, well-tested foundation ready for external integrations.

---

### Week 5: First External Integration - File Manager (Days 21-25)
**Goal:** Integrate with real file systems beyond workspace
**Daily Tasks:**

**Day 21 (2-3 hrs): Design File Manager Tool**
- [ ] Create `FileManagerTool` with:
  - Safe path resolution (no `../` escapes)
  - Metadata about file (size, modified date)
  - Preview mode (first N lines)
  - Directory tree visualization
  - Whitelist of allowed directories
- [ ] Add configuration for allowed paths
- [ ] Write security tests

**Research:**
- [Path Traversal Attack Prevention](https://owasp.org/www-community/attacks/Path_Traversal)

**Day 22 (2-3 hrs): Implement File Manager**
- [ ] Complete FileManagerTool implementation
- [ ] Test with actual files in `/Documents`
- [ ] Test permission checks
- [ ] Verify error handling for edge cases
- [ ] Add tool to agent registry

**Day 23 (2-3 hrs): Context Window for Files**
- [ ] Implement smart file loading:
  - Summarize large files
  - Load file fragments by line range
  - Cache file contents with invalidation
- [ ] Add tests for file context inclusion

**Day 24 (2-3 hrs): Evaluation for File Integration**
- [ ] Create test scenarios:
  - "Read this file and summarize it"
  - "Count files in this directory"
  - "Find the configuration file"
- [ ] Run evaluation manually
- [ ] Document results and edge cases

**Day 25 (2-3 hrs): Polish & Commit**
- [ ] Add error recovery for file system errors
- [ ] Write integration guide in `/docs/integrations/`
- [ ] Tag `v0.3.0`

**Deliverable:** Agent can safely read and explore the file system.

---

### Week 6: Second Integration - Environment & System Info (Days 26-30)
**Goal:** Add system introspection capabilities
**Daily Tasks:**

**Day 26 (2-3 hrs): System Info Tool**
- [ ] Create `SystemInfoTool`:
  - CPU/memory usage
  - Environment variables (safe subset)
  - Node.js version
  - Installed tools (git, npm, etc.)
  - Current time/timezone

**Day 27 (2-3 hrs): Environment Manager**
- [ ] Create `.env` support:
  - Load from `.env.local` (gitignored)
  - Provide safe access to configuration
  - Secrets masking in logs

**Day 28 (2-3 hrs): Shell Command Tool (Limited)**
- [ ] Create `ShellCommandTool` with:
  - Whitelist of allowed commands
  - Timeout for safety
  - Output capture (first 500 lines)
  - Dry-run mode for safety
- [ ] Example: `npm list`, `git status`, `ls`

**Day 29 (2-3 hrs): Testing & Security**
- [ ] Security audit of shell tool
- [ ] Test that dangerous commands are blocked
- [ ] Test env var masking in logs
- [ ] Evaluation scenarios

**Day 30 (2-3 hrs): Consolidation & Commit**
- [ ] Tag `v0.4.0`

**Deliverable:** Agent has system awareness and can introspect environment.

---

### Week 7: Guardrails & Reliability (Days 31-35)
**Goal:** Add safety mechanisms and error recovery
**Daily Tasks:**

**Day 31 (2-3 hrs): Input Validation & Sanitization**
- [ ] Create `InputValidator` that:
  - Detects prompt injection attempts
  - Limits input length (e.g., max 4k chars)
  - Checks for sensitive patterns
- [ ] Add guardrails middleware

**Day 32 (2-3 hrs): Rate Limiting & Backoff**
- [ ] Implement rate limiter:
  - Max N messages per minute
  - Exponential backoff on LLM failures
  - Token budget tracking per day
- [ ] Add token budget enforcement

**Day 33 (2-3 hrs): Error Recovery Strategies**
- [ ] Implement retry logic for:
  - LLM timeouts
  - Tool execution failures
  - Memory/file access errors
- [ ] Add fallback responses
- [ ] Graceful degradation when context is full

**Day 34 (2-3 hrs): Audit & Traceability**
- [ ] Create audit log:
  - Every tool use logged with inputs/outputs
  - User actions tracked
  - Agent decisions logged
  - Searchable by date/tool/user
- [ ] Add query tool for audit logs

**Day 35 (2-3 hrs): Testing & Documentation**
- [ ] Comprehensive test of error paths
- [ ] Document safety assumptions
- [ ] Tag `v0.5.0`

**Deliverable:** Agent with safety mechanisms and full auditability.

---

### Week 8: Polish, Performance & Deployment Prep (Days 36-40)
**Goal:** Production-ready foundation
**Daily Tasks:**

**Day 36 (2-3 hrs): Performance Benchmarking**
- [ ] Benchmark full conversation loop
- [ ] Optimize hot paths (token counting, context trimming)
- [ ] Profile memory usage
- [ ] Document performance characteristics

**Day 37 (2-3 hrs): Comprehensive Documentation**
- [ ] Write `/docs/USER_GUIDE.md` for end users
- [ ] Write `/docs/DEVELOPER_GUIDE.md` for contributors
- [ ] Create `/docs/API.md` for tool developers
- [ ] Add ARCHITECTURE.md diagrams

**Day 38 (2-3 hrs): Docker Setup (Optional)**
- [ ] Create `Dockerfile` for containerized agent
- [ ] Add `docker-compose.yml` for Ollama + Agent
- [ ] Test container build and run
- [ ] Document in `README.md`

**Day 39 (2-3 hrs): Final Testing & Bug Fixes**
- [ ] Run full test suite
- [ ] Manual testing of all features
- [ ] Address any regressions
- [ ] Performance validation

**Day 40 (2-3 hrs): Release & Retrospective**
- [ ] Tag `v1.0.0`
- [ ] Write release notes
- [ ] Create `/docs/FUTURE_WORK.md` for next phases:
  - Real integrations (OneDrive, Slack, Email)
  - Persistent vector storage
  - Multi-user support
  - Web UI
- [ ] Commit retrospective notes

**Deliverable:** v1.0.0 - Feature-complete agent harness foundation.

---

## Research & Resources

### Core Concepts (Read these first)
1. **Agent Architecture:**
   - [Building Effective Agents (Anthropic)](https://www.anthropic.com/research/building-effective-agents)
   - [Agent Design Patterns (Lilian Weng)](https://lilianweng.github.io/posts/2023-06-23-agent/)

2. **Tool Use & Function Calling:**
   - [OpenAI Function Calling](https://platform.openai.com/docs/guides/function-calling)
   - [Claude Tool Use Guide](https://docs.anthropic.com/en/docs/build-a-chatbot-with-claude)

3. **Context Management:**
   - [Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
   - [Token Counting Best Practices](https://platform.openai.com/docs/guides/tokens)

### Implementation References
4. **Agent Frameworks:**
   - [LangChain Docs](https://python.langchain.com/) (Python, but great patterns)
   - [Vercel AI SDK](https://sdk.vercel.ai/) (TypeScript alternative)

5. **TypeScript & Architecture:**
   - [TypeScript Handbook](https://www.typescriptlang.org/docs/)
   - [Clean Code in TypeScript](https://github.com/labs42io/clean-code-typescript)

6. **Testing & Evaluation:**
   - [Vitest Documentation](https://vitest.dev/)
   - [LLM Evaluation Frameworks](https://huggingface.co/blog/llm-evaluation)

---

## Estimated Timeline

| Phase | Duration | Cumulative | Status |
|-------|----------|-----------|--------|
| Week 1: Foundation | 3-4 hrs/day × 5 = 15-20 hrs | 15-20 hrs | 🔲 Todo |
| Week 2: Memory & Tools | 3-4 hrs/day × 5 = 15-20 hrs | 30-40 hrs | 🔲 Todo |
| Week 3: Integrations & Eval | 3-4 hrs/day × 5 = 15-20 hrs | 45-60 hrs | 🔲 Todo |
| Week 4: Consolidation | 2-3 hrs/day × 5 = 10-15 hrs | 55-75 hrs | 🔲 Todo |
| Week 5-8: Integrations & Polish | 2-3 hrs/day × 20 = 40-60 hrs | 95-135 hrs | 🔲 Todo |

**Target Completion:** Mid-October 2026 (assuming start date ~August 13)

**Buffer:** Plan includes 20-30 hour buffer for unexpected issues, deeper learning, or detours.

---

## Success Criteria (v1.0.0)

✅ Agent responds to multi-turn conversations
✅ Executes tools (calculator, file reader, web search)
✅ Manages context and memory across sessions
✅ Handles errors gracefully
✅ Provides audit trails for tool usage
✅ Serializes/loads conversation state
✅ Has >70% test coverage
✅ Fully documented (API, user guide, architecture)
✅ Runs locally with Ollama
✅ Foundation for future integrations (OneDrive, Slack, etc.)

---

## Daily Habits for Success

- **Start of day:** Check progress against plan, adjust if needed
- **During coding:** Keep tests running, commit frequently (daily)
- **End of day:** Write 2-3 line summary of what was done
- **End of week:** Review against plan, adjust week ahead
- **Reference docs:** Keep browser tab open to relevant research papers/docs

---

## Next Steps

1. **Today:** Review this plan, adjust timeline if needed
2. **Day 1:** Start Week 1, Day 1 (TypeScript setup)
3. **Weekly:** Adjust plan based on actual progress
4. **Every 2 weeks:** Reassess estimated completion date

Good luck! This is a solid engineering challenge that will teach you a lot about LLM agents. 🚀

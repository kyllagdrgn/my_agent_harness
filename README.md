# My Agent Harness

An experimental workspace for learning how to build an AI agent harness by implementing one step by step. Here are some search results that inspired this project:

- [https://www.damiandemasi.com/projects/build-your-own-agent](https://www.damiandemasi.com/projects/build-your-own-agent)
- [https://github.com/Colo-Codes/project-custom-llm-harness](https://github.com/Colo-Codes/project-custom-llm-harness)
- [https://anthonymaio.substack.com/p/build-your-first-agent-harness-in](https://anthonymaio.substack.com/p/build-your-first-agent-harness-in)
- [https://dev.to/robearlam/an-introduction-to-harness-engineering-3j9l](https://dev.to/robearlam/an-introduction-to-harness-engineering-3j9l)

## Overview

This repository is a hands-on learning project. The goal is to understand how an agent harness should be designed, built, and evolved over time.

Current working definition of an agent harness:

An agent harness is the layer that manages interactions with a language model, including user input, tool calls, context handling, memory, and response orchestration.

## Project Goal

Build a personal assistant that can support daily work tasks with safe, auditable integrations.

## Planned Integrations

- OneDrive
- Email
- Slack
- Microsoft Teams
- JSM and Jira
- SharePoint and Confluence

## Core Features

### Phase 1: Foundation (Weeks 1-2)
- [x] Project structure and TypeScript setup
- [ ] LLM Client integration (Ollama)
- [ ] Message types and data structures
- [ ] Context Manager (FIFO-based message trimming)
- [ ] Memory Store (short-term and long-term)
- [ ] Tool Registry and Tool Call abstraction
- [ ] Basic CLI interface for chat
- [ ] Conversation loop (user input → LLM → response)

### Phase 2: Core Infrastructure (Weeks 3-4)
- [ ] Tool execution engine
- [ ] Token counting and context window calculation
- [ ] Message history persistence (JSON/SQLite)
- [ ] Conversation state serialization
- [ ] Error handling and graceful degradation
- [ ] Logging framework
- [ ] Unit tests for core components

### Phase 3: First Integrations (Weeks 5-6)
- [ ] Tool abstraction framework
- [ ] Mock integration for testing
- [ ] Basic file system tool (read/write operations)
- [ ] Calculator/computation tool
- [ ] Web search mock tool
- [ ] Tool invocation from LLM responses

### Phase 4: Reliability & Polish (Weeks 7-8)
- [ ] Input validation and sanitization
- [ ] Rate limiting and backoff strategies
- [ ] Test suite with evaluation scenarios
- [ ] Documentation and examples
- [ ] Performance optimization

## Roadmap

### Phase 1: Foundation

- Choose a model strategy: local (Ollama, LLM Workshop, Docker Desktop) or cloud (Microsoft 365, Azure)
- Create a basic chat interface
- Define a context management approach
- Define a memory approach
- Add initial tool support

### Phase 2: Integrations

- Add one external integration at a time
- Add auth and permissions per integration
- Add logging and traceability for tool usage

### Phase 3: Reliability

- Add evaluation scenarios
- Add guardrails and error handling
- Improve performance and response quality

## Repository Structure

```text
.
├── README.md
├── typescript/ # typescript code for interacting with an LLM
└── python/     # Python code for interacting with an LLM
```

Note: The structure is expected to evolve as the project matures.

## Getting Started

1. Pick a language folder to start with: typescript or python.
2. Build a minimal chat loop.
3. Add one capability at a time: context, memory, then tools.
4. Keep experiments small and document decisions in this README.

## Contribution Notes

- Keep changes focused and incremental.
- Document important decisions and tradeoffs.
- Prefer simple, testable designs over complex abstractions early on.

## Status

Early exploration and design stage.

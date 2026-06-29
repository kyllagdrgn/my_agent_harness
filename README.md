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

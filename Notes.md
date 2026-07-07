# Notes about work agent

## Second-brain structure

|- second-brain
|-- _agent:
|--- reflections
|---- summearies of sessions
|--- about-me.md: description of me, my role and how I would like information presented
|--- command state files.json: contains last run, list of resourcess used, ex. morning-standup: contains the MCP servers used
|-- .copilot
|--- mcp-config.json
|-- .github
|--- prompts
|---- this is a list of prompt.md file, each containing a header section that includes `command: /<command-name>;version: 1.0;tier: cheap|m|ex;offload_eligble: T|F;mcp_called: [mcps];variables: [{name: "", source: "", description: ""}]` and sections command (one line description), System context, How to think about sources, Setup, Guardrails, Refresh, Loop Back, Resolve MCP, Instructions, Task, Input, Output, Oputup format (MD template), Rules, harness:spend
|-- .vscode
|--- mcp.json
|--- mcp.json.bak
|--- settings.json
|-- .xit
|--- extensions: local MCP node apps
|-- archives
|-- areas
|-- harness
|--- agent-rules
|---- templates.md, AGENTS.md, copilot-instructions.md, routing.md, README.md
|--- commands
|---- command directory
|----- test
|------ README.md
|----- data-disclosure.md
|----- example-output.md
|----- prompt.md
|----- README.md
|----- tier.json
|--- mcp
|---- mcp directories
|----- auth-<mcp>.md
|----- mcp-<mcp>.json
|----- README.md
|----- smoke-<mcp>.ps1
|--- tokenomics: instructions for presenting the token cost of requests
|-- notes: where the system stores information in sub-directories
|--- Achievements
|--- To_Dos
|-- Projects: track projects
|-- resources: reference material to augment context and/or generated

## harness

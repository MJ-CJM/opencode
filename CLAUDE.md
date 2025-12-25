# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Install dependencies
bun install

# Run dev server (main development command)
bun dev

# Type checking
bun typecheck              # runs turbo typecheck
bun run --cwd packages/opencode tsgo --noEmit

# Run tests
bun run --cwd packages/opencode test           # all tests
bun test packages/opencode/test/tool/bash.test.ts  # single test file

# Regenerate SDK after API/server changes
./script/generate.ts
```

## Architecture Overview

OpenCode is a multi-layered AI coding agent with a server/client architecture. The TUI is just one of several possible frontends.

### Package Structure

- **packages/opencode/** - Core business logic and server
  - `src/agent/` - AI agent orchestration (permissions, tools, prompts)
  - `src/provider/` - Model provider abstraction (15+ providers: Anthropic, OpenAI, Azure, Google, etc.)
  - `src/session/` - Session management with message history, compaction, revert
  - `src/server/` - Hono-based HTTP/WebSocket server
  - `src/cli/` - CLI commands with yargs
  - `src/cli/cmd/tui/` - TUI implementation using Solid.js + @opentui
  - `src/tool/` - Tool registry (40+ tools: bash, edit, glob, grep, read, write, etc.)
  - `src/config/` - Configuration cascade (global → project → user)
  - `src/mcp/` - Model Context Protocol integration
  - `src/lsp/` - Language Server Protocol implementation
- **packages/plugin/** - `@opencode-ai/plugin` source
- **packages/sdk/js/** - TypeScript SDK for API access
- **packages/desktop/** - Desktop app (Electron-based)
- **packages/web/** - Website

### Key Patterns

**Instance-based State**: Each project directory gets isolated state via `Instance.provide()` and `Instance.state()`. Most operations run within an instance context.

**Event-Driven**: Bus system (`src/bus/`) for inter-module communication. Sessions emit events (Created, Updated, Completed, Archived).

**Configuration Cascade**: Settings loaded from environment → global config → project `opencode.jsonc` → user overrides.

**Tool Execution**: Tools define parameters with Zod schemas. The agent calls tools through `ToolRegistry`, which manages permissions per-tool.

### Server/Client Flow

1. Server starts via `bun dev` or `opencode serve`
2. Hono handles REST/WebSocket at `src/server/server.ts`
3. SDK (`@opencode-ai/sdk`) provides typed client access
4. TUI attaches via WebSocket for real-time updates

### TUI Stack

Built with @opentui/solid (Solid.js for terminal). Entry point: `src/cli/cmd/tui/app.tsx`. Key contexts: SDK, sync, theme, keybind, route.

## Style Guide

- Keep logic in single functions unless composable/reusable
- Avoid destructuring, `else`, `try/catch`, `let`, `any`
- Prefer single-word variable names when descriptive
- Use Bun APIs (e.g., `Bun.file()`) where applicable
- Prefer `.catch()` over `try/catch`

## Contributing Notes

- UI/core feature changes require design review with core team
- Before adding functions, check if behavior exists elsewhere
- Keep PRs small and focused
- Run `./script/generate.ts` after API or SDK changes

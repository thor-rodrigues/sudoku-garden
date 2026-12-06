<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Ines' Sudoku Garden

A mobile-first, cute cartoon-styled Sudoku game. Built with Next.js and [UI SDK](https://ui-sdk.dev) (`@ui-sdk/react`, `@ui-sdk/core`, beta). UI SDK docs for the installed version are in `node_modules/@ui-sdk/react/docs/` (start with `llms.txt`); read them before building components.

## Conventions

- Use Bun for everything: `bun install`, `bun run <script>`, `bunx`. Never npm or npx.
- Commits use [Conventional Commits](https://www.conventionalcommits.org), all lowercase: `feat: add number pad`, `fix(board): highlight peers on select`.
- Write the least code that does the job. Prefer deleting code over adding it, and no abstractions before they're needed.
- Comments only where a developer would otherwise make a mistake. Never comment what the code already says.
- Design for phones first: touch targets of at least 44px, text inputs at 16px or more, respect safe-area insets.
- Read [DESIGN.md](DESIGN.md) before any UI work and use its tokens; never hard-code a colour or size that has a token.

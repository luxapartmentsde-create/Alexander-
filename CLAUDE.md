# CLAUDE.md - AI Assistant Guide for Alexander-

## Repository Overview

**Repository:** `luxapartmentsde-create/Alexander-`
**Status:** Newly initialized repository - project setup in progress.

This document serves as the primary reference for AI assistants working with this codebase. It should be updated as the project evolves.

## Current State

This repository is in its initial setup phase with no source code, configuration, or documentation yet established. As the project develops, this file should be updated to reflect:

- The chosen language(s) and framework(s)
- Project architecture and directory layout
- Build and test workflows
- Coding conventions and standards

## Directory Structure

```
Alexander-/
├── CLAUDE.md          # This file - AI assistant guide
└── .git/              # Git repository metadata
```

> **Note:** Update this section as the project structure grows.

## Development Workflow

### Branch Strategy

- **Feature branches** follow the pattern: `claude/<description>-<id>`
- Always develop on the designated feature branch
- Never push directly to `main` or `master` without explicit permission

### Git Conventions

- Write clear, descriptive commit messages focused on "why" rather than "what"
- Keep commits atomic - one logical change per commit
- Always verify changes with `git status` and `git diff` before committing

### Pushing Changes

- Use `git push -u origin <branch-name>` for pushes
- Branch names must start with `claude/` and include the session ID suffix
- On network failures, retry up to 4 times with exponential backoff (2s, 4s, 8s, 16s)

## Code Conventions

> **To be established.** Update this section when the project adopts specific:
> - Programming language(s) and style guides
> - Linting and formatting tools (e.g., ESLint, Prettier, Black, rustfmt)
> - Naming conventions (files, variables, functions, classes)
> - Import/module organization rules

## Build and Test

> **To be established.** Update this section with:
> - Build commands and toolchain
> - Test framework and how to run tests
> - CI/CD pipeline details

## Key Principles for AI Assistants

1. **Read before modifying** - Always read existing code before suggesting changes.
2. **Minimal changes** - Only make changes that are directly requested or clearly necessary. Avoid over-engineering.
3. **No guessing** - If requirements are unclear, ask for clarification rather than making assumptions.
4. **Security first** - Never introduce vulnerabilities (injection, XSS, etc.). Never commit secrets or credentials.
5. **Keep this file updated** - When significant project decisions are made (new frameworks, conventions, structure changes), update this CLAUDE.md to reflect the current state.
6. **Prefer editing over creating** - Edit existing files rather than creating new ones when possible.
7. **No unnecessary additions** - Don't add docstrings, comments, type annotations, or error handling beyond what is needed for the current task.

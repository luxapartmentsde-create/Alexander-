# CLAUDE.md - AI Assistant Guide for Alexander-

## Repository Overview

**Repository:** `luxapartmentsde-create/Alexander-`
**Status:** Chat-App for 5 users - PWA with React + Node.js/Socket.io

This document serves as the primary reference for AI assistants working with this codebase. It should be updated as the project evolves.

## Current State

A real-time chat application for 5 predefined users, built as a Progressive Web App (PWA) installable on mobile devices.

- **Frontend:** React 18, Socket.io-client, CSS (mobile-first)
- **Backend:** Node.js, Express, Socket.io
- **App Type:** PWA (installable on iOS/Android)

## Directory Structure

```
Alexander-/
├── CLAUDE.md              # AI assistant guide
├── .gitignore             # Git ignore rules
├── package.json           # Root package (server dependencies)
├── server/
│   └── index.js           # Express + Socket.io server
└── client/
    ├── package.json       # React app dependencies
    ├── public/
    │   ├── index.html     # HTML entry point
    │   ├── manifest.json  # PWA manifest
    │   ├── sw.js          # Service Worker
    │   ├── icon-192.png   # App icon
    │   └── icon-512.png   # App icon large
    └── src/
        ├── index.js       # React entry point
        ├── App.js         # Main chat component
        └── App.css        # Mobile-first styles
```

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

- **Language:** JavaScript (ES6+), JSX for React components
- **Styling:** Plain CSS, mobile-first, dark theme
- **Naming:** camelCase for variables/functions, PascalCase for components

## Build and Run

```bash
# Install all dependencies
npm run install:all

# Start server (Port 3001)
npm start

# Build client for production
npm run build
```

## Key Principles for AI Assistants

1. **Read before modifying** - Always read existing code before suggesting changes.
2. **Minimal changes** - Only make changes that are directly requested or clearly necessary. Avoid over-engineering.
3. **No guessing** - If requirements are unclear, ask for clarification rather than making assumptions.
4. **Security first** - Never introduce vulnerabilities (injection, XSS, etc.). Never commit secrets or credentials.
5. **Keep this file updated** - When significant project decisions are made (new frameworks, conventions, structure changes), update this CLAUDE.md to reflect the current state.
6. **Prefer editing over creating** - Edit existing files rather than creating new ones when possible.
7. **No unnecessary additions** - Don't add docstrings, comments, type annotations, or error handling beyond what is needed for the current task.

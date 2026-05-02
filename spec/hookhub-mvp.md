# HookHub MVP Specification

## Overview

HookHub is a browsable directory of open-source Claude Code hooks. It lets developers discover hooks shared by the community, understand what they do, and navigate to their source repositories.

## Background: Claude Code Hooks

Claude Code hooks are shell commands, HTTP endpoints, or prompts that fire deterministically at lifecycle events during a Claude Code session. Developers configure them in `.claude/settings.json` to automate validation, formatting, notifications, and other integrations without relying on the LLM to decide when to run them.

Common lifecycle events: `PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `SessionStart`, `SessionEnd`, and others.

HookHub surfaces community-built hooks so developers can find, understand, and adopt them quickly.

---

## MVP Scope

The MVP is read-only. It displays a curated static list of hooks. No authentication, no submissions, no search.

---

## Data Model

Each hook entry contains:

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique identifier |
| `name` | string | Short display name |
| `event` | string | Lifecycle event the hook fires on (e.g. `PreToolUse`) |
| `category` | string | Functional category (e.g. "Formatting", "Notifications", "Security") |
| `description` | string | One or two sentence summary of what the hook does |
| `repo_url` | string | Link to the GitHub repository |

---

## UI Requirements

### Main Page (`/`)

- Page header with the HookHub name and a one-line tagline
- Responsive grid of hook cards (1 column on mobile, 2 on tablet, 3 on desktop)
- Static data — no loading states required for MVP

### Hook Card

Each card displays:
- **Name** — prominent, easy to scan
- **Event** — the lifecycle event as a small monospace badge (e.g. `PreToolUse`)
- **Category** — a pill label for visual grouping
- **Description** — short summary, 2–3 lines max
- **"View on GitHub" link** — opens the repo in a new tab

---

## Constraints

- No authentication
- No backend or database — static/mock data only
- No create, edit, or delete — read-only
- No search or filtering in MVP

---

## Success Criteria

- Hooks render in a responsive grid on desktop and mobile
- Each card clearly communicates what the hook does and when it fires
- Every card links correctly to a GitHub repository
- UI is clean and readable with no layout breaks

---

## Out of Scope (Future)

- Search and filter by event or category
- Community submissions
- GitHub API integration to auto-fetch hook metadata
- Ratings, comments, or save/bookmark
- Hook detail pages

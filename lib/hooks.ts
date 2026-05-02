export type HookCategory =
  | "MONITORING"
  | "SECURITY"
  | "WORKFLOW"
  | "TESTING"
  | "INTEGRATION"
  | "UTILITY"
  | "LEARNING"
  | "TEAM";

export type HookType =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "Notification"
  | "Stop"
  | "SubagentStop"
  | "SubagentStart"
  | "SubagentStream";

export interface Hook {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  githubUrl: string;
  author: string;
  stars?: number;
  language: string;
  hookTypes: HookType[];
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<HookCategory, string> = {
  MONITORING: "Monitoring & Observability",
  SECURITY: "Security & Validation",
  WORKFLOW: "Workflow Automation",
  TESTING: "Testing & Quality",
  INTEGRATION: "External Integration",
  UTILITY: "Utilities & Helpers",
  LEARNING: "Learning & Examples",
  TEAM: "Team Collaboration",
};

export const CATEGORY_COLORS: Record<HookCategory, string> = {
  MONITORING: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  SECURITY: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  WORKFLOW: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  TESTING: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
  INTEGRATION: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  UTILITY: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  LEARNING: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
  TEAM: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
};

export const hooks: Hook[] = [
  {
    id: "claude-code-hooks-mastery",
    name: "Claude Code Hooks Mastery",
    category: "WORKFLOW",
    description:
      "Complete hook lifecycle implementation with deterministic control over Claude Code's behavior across all hook event types.",
    githubUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    stars: 234,
    language: "Python",
    hookTypes: ["PreToolUse", "PostToolUse", "UserPromptSubmit"],
    featured: true,
  },
  {
    id: "claude-code-hooks-multi-agent-observability",
    name: "Multi-Agent Observability",
    category: "MONITORING",
    description:
      "Real-time observability hooks for multi-agent workflows. Track, log, and visualize agent activity across subagent trees.",
    githubUrl:
      "https://github.com/disler/claude-code-hooks-multi-agent-observability",
    author: "disler",
    stars: 189,
    language: "Python",
    hookTypes: ["SubagentStart", "SubagentStop", "SubagentStream"],
    featured: true,
  },
  {
    id: "cchooks",
    name: "cchooks",
    category: "UTILITY",
    description:
      "Lightweight Python SDK for building Claude Code hooks with a clean, minimal API and zero dependencies.",
    githubUrl: "https://github.com/GowayLee/cchooks",
    author: "GowayLee",
    stars: 67,
    language: "Python",
    hookTypes: ["PreToolUse", "PostToolUse", "Notification"],
    featured: true,
  },
  {
    id: "claude-code-hooks-sdk",
    name: "Claude Code Hooks SDK",
    category: "UTILITY",
    description:
      "Laravel-inspired PHP SDK for implementing Claude Code hooks with expressive, fluent interfaces for all hook types.",
    githubUrl: "https://github.com/beyondcode/claude-code-hooks-sdk",
    author: "beyondcode",
    stars: 45,
    language: "PHP",
    hookTypes: ["PreToolUse", "PostToolUse", "Stop"],
    featured: true,
  },
  {
    id: "claude-hub",
    name: "Claude Hub",
    category: "INTEGRATION",
    description:
      "GitHub webhook service that integrates Claude Code with repository events, enabling automated code review and PR workflows.",
    githubUrl: "https://github.com/claude-did-this/claude-hub",
    author: "claude-did-this",
    stars: 112,
    language: "TypeScript",
    hookTypes: ["PostToolUse", "Notification"],
    featured: true,
  },
  {
    id: "claude-code-security-scanner",
    name: "Security Scanner Hooks",
    category: "SECURITY",
    description:
      "Pre-tool hooks that intercept file writes and shell commands to scan for secrets, credentials, and security vulnerabilities.",
    githubUrl: "https://github.com/example/claude-code-security-scanner",
    author: "example",
    stars: 38,
    language: "Python",
    hookTypes: ["PreToolUse"],
  },
  {
    id: "claude-code-test-runner",
    name: "Auto Test Runner",
    category: "TESTING",
    description:
      "Post-tool hooks that automatically run your test suite whenever Claude modifies source files, surfacing failures immediately.",
    githubUrl: "https://github.com/example/claude-code-test-runner",
    author: "example",
    stars: 54,
    language: "TypeScript",
    hookTypes: ["PostToolUse", "Stop"],
  },
  {
    id: "claude-code-slack-notifier",
    name: "Slack Notifier",
    category: "INTEGRATION",
    description:
      "Send Slack notifications when Claude completes tasks, encounters errors, or reaches key milestones in long-running sessions.",
    githubUrl: "https://github.com/example/claude-code-slack-notifier",
    author: "example",
    stars: 29,
    language: "TypeScript",
    hookTypes: ["Notification", "Stop"],
  },
  {
    id: "claude-code-git-guard",
    name: "Git Guard",
    category: "SECURITY",
    description:
      "Validates git operations before execution — prevents force pushes to protected branches and enforces commit message conventions.",
    githubUrl: "https://github.com/example/claude-code-git-guard",
    author: "example",
    stars: 41,
    language: "Bash",
    hookTypes: ["PreToolUse"],
  },
  {
    id: "hooks-tutorial",
    name: "Hooks Tutorial",
    category: "LEARNING",
    description:
      "Step-by-step examples for every Claude Code hook type, with annotated source code and explanations for beginners.",
    githubUrl: "https://github.com/example/claude-code-hooks-tutorial",
    author: "example",
    stars: 93,
    language: "Python",
    hookTypes: ["PreToolUse", "PostToolUse", "UserPromptSubmit", "Notification", "Stop"],
  },
  {
    id: "team-policy-enforcer",
    name: "Team Policy Enforcer",
    category: "TEAM",
    description:
      "Enforce team coding standards and policies via hooks — block restricted patterns, require approvals, and log all agent actions.",
    githubUrl: "https://github.com/example/claude-code-team-policy",
    author: "example",
    stars: 17,
    language: "TypeScript",
    hookTypes: ["PreToolUse", "UserPromptSubmit"],
  },
  {
    id: "cost-tracker",
    name: "Cost Tracker",
    category: "MONITORING",
    description:
      "Track token usage and estimated costs across sessions. Alerts when approaching budget limits during long Claude Code sessions.",
    githubUrl: "https://github.com/example/claude-code-cost-tracker",
    author: "example",
    stars: 76,
    language: "Python",
    hookTypes: ["Stop", "SubagentStop"],
  },
];

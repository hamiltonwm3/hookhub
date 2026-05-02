# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # Start dev server (Turbopack, localhost:3000)
npm run build     # Production build (Turbopack)
npm run start     # Run production build
npm run lint      # Run ESLint (flat config, eslint.config.mjs)
```

No test framework is configured.

## Architecture

Next.js 16.2.4 App Router project. All routes live in `app/`. TypeScript strict mode. Tailwind CSS v4 via `@tailwindcss/postcss`. Path alias `@/*` maps to the project root.

- `app/layout.tsx` — root layout with Geist fonts loaded via `next/font/google`
- `app/page.tsx` — home page
- `app/globals.css` — Tailwind v4 entry (`@import "tailwindcss"`) with CSS variables for light/dark theming
- `next.config.ts` — empty template; add `turbopack`, `cacheComponents`, etc. here (no `experimental.turbopack` wrapper)
- `eslint.config.mjs` — ESLint v9 flat config extending `eslint-config-next`

## Next.js 16 Breaking Changes

These differ from training data on older Next.js versions. Reference `node_modules/next/dist/docs/` for the authoritative API.

**Async Request APIs** — `cookies()`, `headers()`, `draftMode()`, route `params`, and page `searchParams` are now fully async. Always `await` them. Use `npx next typegen` to generate `PageProps`, `LayoutProps`, and `RouteContext` helper types.

**`middleware` → `proxy`** — The `middleware.ts` file and named export are deprecated. Rename to `proxy.ts` / export `proxy`. The `edge` runtime is not supported in `proxy`; keep using `middleware.ts` if you need edge.

**No `next lint`** — Removed. Run `eslint` directly. `next build` no longer runs linting.

**`revalidateTag` requires a second arg** — Pass a `cacheLife` profile: `revalidateTag('posts', 'max')`. For immediate expiration use `updateTag` in a Server Action instead.

**Parallel routes require `default.js`** — Every `@slot` must have an explicit `default.js`; builds fail without it.

**`next/image` defaults changed** — `minimumCacheTTL` is now 4 hours (was 60s), `qualities` defaults to `[75]` only, `imageSizes` no longer includes 16px, local images with query strings need `images.localPatterns.search` config, max redirects default is 3. `images.domains` is deprecated — use `images.remotePatterns`.

**Turbopack is the default** — Both `next dev` and `next build` use Turbopack. Custom webpack configs will break builds; pass `--webpack` to opt out or migrate to Turbopack options. Dev output goes to `.next/dev`.

**Removed** — AMP support, `serverRuntimeConfig`/`publicRuntimeConfig` (use env vars), `experimental.dynamicIO` (renamed to `cacheComponents`), `devIndicators.buildActivity`.

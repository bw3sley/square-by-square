# AGENTS.md

## Package Manager

**Always use `npm`.** Never use `pnpm` or `yarn`.

```bash
npm install           # install deps
npm run dev           # start Vite dev server
npm run build         # type-check (tsc -b) + production build
npm run preview       # preview production build
npm run lint          # lint via oxlint
npm run format        # format via oxfmt
```

## Stack

- **Framework** - React 19, client-side SPA (no SSR, no router)
- **Build** - Vite 8 with the React Compiler
- **Styling** - Tailwind CSS v4, theme tokens in `src/index.css`
- **State** - Zustand (with Immer) in `src/stores/`
- **Icons** - Lucide React
- **Linting / formatting** - oxlint and oxfmt
- **Language** - TypeScript 6

## Project Structure

```
public/               # static assets served from `/` (favicon)
src/
  main.tsx            # entry point
  app.tsx             # app shell and board-level UI state
  index.css           # theme tokens, board cell animations
  assets/             # README cover
  components/         # header, hero, board, sidebar cards, goal dialog
    ui/               # local reusable UI primitives
  lib/
    savings.ts        # board math, limits and money formatting
    utils.ts          # `cn()` class merging
  stores/
    savings-store.ts  # goal, name and saved squares, persisted to localStorage
```

## Path Aliases

`@/*` maps to `./src/*` (set in `tsconfig.app.json` and `vite.config.ts`).

## Board Rules

- A goal of `G` gives `n = ceil((sqrt(1 + 8G) - 1) / 2)` squares, valued 1 to `n`. Their sum, `n(n + 1) / 2`, is the real board total.
- Goals stay between `MIN_GOAL` and `MAX_GOAL` in `src/lib/savings.ts`.
- The board is saved under the `savings-challenge:v1` key with `{ goal, name, checked, updatedAt }`. Keep this shape, or add a migration, so existing boards keep loading.
- Currency is set by `CURRENCY` in `src/lib/savings.ts` (BRL, USD or EUR).

## Key Conventions

- Reusable UI belongs in `src/components/ui/`.
- Use `cn()` from `src/lib/utils.ts` for class merging.
- Use the theme tokens (`bg-forest`, `text-muted`, `bg-sun`...) instead of new hardcoded colors.
- Use named exports only. No default exports in shared components.
- Write functions as `function fn() {}` declarations, not `const fn = () => {}`. Inline one-off callbacks are unaffected.
- oxlint is the linter. Do not add ESLint, Biome or Prettier config.

## Documentation Rules

- Keep this file updated when stack, scripts, or folder structure changes.
- Keep `CLAUDE.md` as a pointer file only.

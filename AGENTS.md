# AGENTS.md — HostelSync

Project-specific guidance for coding agents working in this repository.

## Commands

| Task | Command |
|------|---------|
| Install deps | `npm install` (Node 24, PowerShell execution policy blocks `npm`/`npx`; use `npm.cmd`/`npx.cmd`) |
| Start dev server | `npm run start` (or `npx.cmd expo start`) |
| Android | `npm run android` |
| iOS | `npm run ios` |
| Type check | `npm run typecheck` (`tsc --noEmit`) |
| Lint | `npm run lint` (`expo lint`) |

After installing new native modules, always use `npx.cmd expo install <pkg>` so
Expo picks an SDK-58-compatible version. Do not pin native module versions by
hand. If `ERESOLVE` peer conflicts appear, fix the root dependency (e.g. align
`react`/`react-dom`/`@types/react`) rather than reaching for `--legacy-peer-deps`.

## Architecture

- **Framework:** Expo SDK 58 + Expo Router (file-based routing), TypeScript strict.
- **State:** Redux Toolkit. Slices live in `src/store/slices/`.
- **Forms:** react-hook-form + zod.
- **HTTP:** Axios with a token interceptor in `src/services/`.
- **i18n:** not set up yet. English only; Urdu is planned.
- **Path alias:** `@/*` → `src/*` (plus per-area aliases). Configured in `tsconfig.json`.

### Folder layout

```
app/                      Expo Router routes (every file = a route)
  (auth)/                 Auth flow (splash, welcome, signup, OTP, login, forgot)
  (setup)/                Student verification + profile wizard
  owner-setup/            Owner verification + setup
  (student)/(tabs)/       Student tabs: home, rooms, matches, chat, living
  (student)/              Student stack screens (filters, detail, safety, settings)
  owner/(tabs)/           Owner tabs: home, listings, requests, chat, profile
  owner/                  Owner stack screens
  living/                 Living-together feature (stretch)
src/
  components/{ui,matching,rooms,chat,owner,safety}   Reusable components
  theme/                  Design tokens (colors, spacing, typography, shadows)
  services/               Axios clients + API modules
  store/slices/           Redux slices
  mock/                   Mock data + mock API
  types/                  Domain types
  utils/                  Helpers
  hooks/                  Custom hooks
  constants/              App-wide constants
```

## Conventions

- Use the design tokens from `src/theme` (never hardcode colours/sizes).
- Components live under `src/components/<area>/`; one component per folder with
  `index.tsx` + styles via `StyleSheet.create` or token objects.
- SOS / danger red (`theme.colors.danger`) is reserved strictly for SOS and destructive
  actions. Do not reuse it for generic warnings.
- Keep all screens presentable: every screen needs loading, empty, and error states.
- Do not commit secrets. Never hardcode API base URLs; read from `expo-constants` / env.

## Rules

- Same gender only. Only an administrator verifies accounts. A failed SOS must
  be shown as failed. Hide full names until both people accept.

## Status

See `README.md` and `docs/TODO.md`. The app runs on sample data and has no backend yet.

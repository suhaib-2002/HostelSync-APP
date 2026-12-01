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
- **i18n:** i18next (English + Urdu) in `src/i18n/`.
- **Path alias:** `@/*` → `src/*` (plus per-area aliases). Configured in `tsconfig.json`.

### Folder layout

```
app/                      Expo Router routes (every file = a route)
  (auth)/                 Auth flow (splash, welcome, signup, OTP, login, forgot)
  (setup)/                Student verification + profile wizard
  owner-setup/            Owner verification + setup
  (student)/(tabs)/       Student tabs: matches, rooms, chat, profile, living
  (student)/              Student stack screens (filters, detail, safety, settings)
  (owner)/(tabs)/         Owner tabs: home, listings, requests, chat, profile
  (owner)/                Owner stack screens
  living/                 Living-together feature (stretch)
src/
  components/{ui,matching,rooms,chat,owner,safety}   Reusable components
  theme/                  Design tokens (colors, spacing, typography, shadows)
  services/               Axios clients + API modules
  store/slices/           Redux slices
  mock/                   Mock data + mock API
  types/                  Domain types
  utils/                  Helpers
  i18n/                   Translations + i18next config
  hooks/                  Custom hooks
  constants/              App-wide constants
```

## Conventions

- Use the design tokens from `src/theme` (never hardcode colours/sizes).
- Components live under `src/components/<area>/`; one component per folder with
  `index.tsx` + styles via `StyleSheet.create` or token objects.
- SOS / danger red (`#DC2626`) is reserved strictly for SOS and destructive
  actions. Do not reuse it for generic warnings.
- Keep all screens presentable: every screen needs loading, empty, and error states.
- Do not commit secrets. Never hardcode API base URLs; read from `expo-constants` / env.

## Status

- Step 0 (scaffold) complete. Android bundle verified compiling via Metro.
- Step 1 (design system) complete. Theme + all reusable components with area
  barrels (`src/components/{ui,matching,rooms,chat,owner,safety,layouts}`) and a
  hidden gallery at `app/dev/gallery.tsx`.
- Step 2 (navigation skeleton) complete. All routes exist as placeholders across
  the 5 areas (auth, student setup, owner setup, student, owner) plus living.
  Redux store + minimal `auth` slice, `useSessionGate` redirect rules, student &
  owner bottom tabs, SOS shield in every main-screen header, and a dev switcher
  at `app/dev/areas.tsx` to jump to any area/session.
  - Routes with children use a folder + `index.tsx` (settings, room/[id],
    chat/[id], living/chores, living/bills, find-together) to avoid file+dir
    name collisions in Expo Router.
- Verified: `npm run typecheck` clean, `npx.cmd eslint . --ext .ts,.tsx` clean,
  and `npx.cmd expo export --platform android` bundles successfully (1842 modules).
  (`expo lint` wraps an old ESLint major; run `eslint` directly.)
- Step 3 (fake backend) complete:
  - Domain types in `src/types` (common, enums, models) covering every proposal
    field; UI option lists in `src/constants/options.ts`.
  - Mock data in `src/mock` (students, owners, rooms, matches, chats/polls,
    requests, safety, notifications, living).
  - Axios service layer in `src/services` (`config`, `tokenStorage`, `apiClient`,
    `utils`) + endpoint modules `{auth,profile,matches,rooms,chat,safety,notifications,owner,living}`
    that use mock data or the real API based on `EXPO_PUBLIC_USE_MOCK`. Token
    hydrated at startup in `app/_layout.tsx`.
  - Redux slices in `src/store/slices` (profile, test, matches, filters, rooms,
    requests, chat, polls, safety, notifications, settings, ownerVerification,
    owner, living) + existing auth, all registered in `src/store/index.ts`.
- Step 4 (auth 01–06) complete. Splash + welcome (role choice) exist; signup,
  verify-otp (30s resend timer), login and forgot-password are built with
  react-hook-form + zod (`src/schemas/auth.ts`), wired to `authApi` + the `auth`
  slice, and route by role/completeness via `src/utils/navigation.ts`.
- Step 5 (student verification + profile 07–12) complete. ID upload (expo-image-picker),
  3-state verification screen with `StatusTimeline`, and the 4-step wizard
  (basics → lifestyle → deal-breakers → photo) writing to a `setup` draft slice
  (`src/store/slices/setupSlice.ts`) and committing via `profileApi`. Reusable
  `ChipGroup` (`src/components/ui`) and `pickImage` util added. Finish sets
  `profileComplete` and routes to `/matches`.
- Step 6 (lifestyle test 13–15) complete. Intro screen, timed scenario questions
  (`test/[number]`, 30s timer per question via a keyed child), and a stated-vs-observed
  summary. Uses the `test` slice + `profileApi`; `submitTest` runs on the last question.
- Step 7 (matching 16–21) complete. Match list (real `MatchCard` list + "add
  trusted contact" card + SOS shield + filter entry), match detail (score, why-you-
  match, issues, talk-before-moving-in, privacy note), the full filter set
  (`FilterSection` + `EnumChips` + min-score/verified/same-gender/budget), connect
  sheet screen, requests inbox (accept/decline + bed requests), and notifications
  (read/mark-all). All wired to `matchesApi` + matches/filters/requests/notifications/safety slices.
- Step 8 (rooms 22–27) complete. Room list with List/Map toggle (`react-native-maps`,
  markers from `Room.coordinates`), full room filter set (`room-filters`, multi-select
  hostel/room type/facilities, distance/rent/beds/curfew/guests/verified), room detail
  with gallery + facilities + house rules, save (heart on card), saved-rooms list, and
  bed request screen. Wired to `roomsApi` + rooms/filters slices.
  - Note: `react-native-maps` on Android needs a Google Maps API key in `app.json`
    to render tiles; without it the map is blank but the app still runs.
- Step 9 (chat 33–34) complete. Reusable `ConversationList` + `ConversationView`
  (bubbles, send, poll voting, header menu: Block / Report / Share number / Start
  living agreement) in `src/components/chat`. Student `chat` tab + `chat/[id]` and
  owner `chat` tab + `chat/[id]` (reuses the same components, `me=o1`). Wired to
  the chat/polls slices + `chatApi`.
- Step 10 (safety & SOS 36–41) complete. Safety hub, trusted contacts (add/remove),
  hold-to-send SOS (3s, `SOSButton`, requests device location), SOS-active screen with
  map + notified contacts + "I am safe", report screen (reason chips + details), and
  blocked users. A global `SosGlobalBanner` (mounted in `app/_layout.tsx`) shows the red
  SOS banner above every screen while active and clears on "I am safe".
- Step 11 (account 42–46) complete. Profile tab (summary, stats, quick links),
  edit profile (basics + bio, saves via `profileApi`), settings (language en/ur +
  push/email toggles + links + logout), delete account (confirm flow), and help &
  about. Uses the profile/settings/auth slices.
- Step 12 (owner side) complete. Owner setup (73 basics, 71 upload documents,
  72 verification status), dashboard home (28, `StatCard`s + listings), listings tab,
  requests tab (31), shared `ListingForm` for 29 (new + edit, all filter fields incl.
  generator/UPS, curfew, guest policy, 4+ beds), manage beds (30, `BedTile` status
  cycling), and listing preview (32). Owner chat already done. Wired to owner/ownerVerification/requests slices + `ownerApi`.
  - Note: edit listing re-uses `ownerApi.saveListing` (mock creates a new record).
- Step 13 (combined search 74–75) complete. Rooms tab now has a
  "Rooms only | Rooms + roommates" switch (combo mode renders `ComboRoomCard`s +
  a Combined-filters entry); `find-together` results (Rooms/Roommates tabs) and
  `find-together/filters` (Room + Roommate sections) screens; and room detail shows
  a "Compatible roommates for this room" section (count, best score, sample
  `MatchCard`s, Find-roommates button). Wired to rooms/matches/filters slices.
- `npm run typecheck` and `npx.cmd eslint . --ext .ts,.tsx` are both clean.
- Step 14 (chatbot + admin) complete. `assistant.tsx` rule-based chatbot with
  suggested prompts; admin web panel at `admin/index.html` — a standalone React
  (CDN) page with login, Verification (Students/Owners approve/reject), Reports,
  Listings moderation, Users + ban confirmation. Open it directly in a browser.
- Step 15 (living together 78, 79, 53–70) complete. Living hub tab (stat cards +
  agreement status + quick links), confirm move-in, check-in, rematch + results,
  swap post + matches, conflict help, agreement (questions → draft → sign),
  chore rota + add + reminders, and bills (list, add, split/balances, settle,
  detail, monthly summary). Wired to the `living` slice + `livingApi`.
- Step 16 (polls 76–77) complete. Create-poll (2–5 options) and poll-results
  screens using `chatApi` + the `polls` slice.
- Step 17 (polish + release): typecheck + lint clean; Android export bundles
  (2046 modules). Loading/empty/error states are present on data screens.
  Remaining (needs hardware/accounts, not automatable here): real Urdu i18n
  translations, wiring the live FastAPI backend (`EXPO_PUBLIC_USE_MOCK=false`),
  device testing, and the signed APK/AAB build.
- Verified: `npm run typecheck`, `npx.cmd eslint . --ext .ts,.tsx`, and
  `npx.cmd expo export --platform android` all succeed.
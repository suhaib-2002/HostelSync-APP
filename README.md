# HostelSync

Smart roommate matching and hostel-room search for students in Pakistan.
Final Year Project, BS Computer Science.

This repository contains the **mobile app front end**. It runs on sample data;
the FastAPI backend, database and AI model are still to be built.

## Run it

You need Node.js and, for a phone, a development build or an Android emulator.

```bash
npm install
npm run android     # build and run on Android
npm run web         # quick preview in a browser (maps are placeholders)
```

On Windows PowerShell, use `npm.cmd` if script execution is blocked.

Check your work before every push:

```bash
npm run typecheck
npx eslint . --ext .ts,.tsx
```

## Demo mode

`EXPO_PUBLIC_USE_MOCK` is `true` by default (see `.env.example`).

- Any valid email and password logs you in as a verified sample student.
- New accounts must upload a document. On the status screen, use
  **Demo: admin approves** to continue.
- Set `EXPO_PUBLIC_USE_MOCK=false` and `EXPO_PUBLIC_API_URL` to use a real backend.

## Design

The approved screens are in
[docs/design/HostelSync-UI-Screens.pdf](docs/design/HostelSync-UI-Screens.pdf).
Colours, fonts, spacing and shadows are in `src/theme/index.ts`. Use those
tokens instead of fixed values.

## Project rules

1. **Same gender only** for matching and gendered hostels.
2. **Only an administrator verifies** students and owners. Matching stays locked
   until approval.
3. **SOS must never look successful when it failed.**
4. Before both people accept a connection, show only a first name and last initial.

The app follows these rules in demo mode. **The backend must enforce them too**;
checks in the app alone can be bypassed.

## Folder guide

| Path | Contents |
|---|---|
| `app/(auth)` | Welcome, sign up, log in |
| `app/setup`, `app/owner-setup` | Verification and profile setup |
| `app/(student)` | Student tabs and screens |
| `app/owner` | Hostel owner tabs and screens |
| `src/components` | Reusable components |
| `src/services` | API calls (sample data or backend) |
| `src/store` | Redux Toolkit state |
| `src/mock` | Sample data |
| `admin/` | Admin web page prototype |

## What is left

See [docs/TODO.md](docs/TODO.md).

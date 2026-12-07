# ListWise

One list. Every aisle. No forgotten milk.

ListWise is a shared household shopping list that groups items by store aisle, tracks quantities and estimated prices, and builds a complete list from a plain description. Type "taco night for 4" or "weekly basics for 2" and ListWise builds the whole list, grouped so one walk down each aisle covers everything.

Built by Aryanmouli Cherupalli.

## Who it helps

- Households and roommates who keep losing track of a shared list on paper or in chat threads.
- Anyone who walks back across the store three times because the list was not in aisle order.
- Planners who want a rough total before they shop, not a surprise at the till.

## Features

- **Aisle lanes home** — the list is a vertical stack of horizontal aisle lanes (Produce, Dairy, Bakery, Pantry, Frozen, Household), each item a chip with quantity and estimated price.
- **Data hero** — a big estimated total up top, with how much is still to go.
- **Build a list** — describe a meal or a weekly shop in plain words, pick how many people, and get a complete grouped list with quantities scaled to the group. Add it all in one tap.
- **Add an item** — name, aisle (guessed for you, easy to change), quantity and estimated price. Forms start fresh every visit.
- **Aisles view** — one card per aisle with counts and subtotals, in store order.
- **Item detail** — quantity, line price, tick off, or remove.
- **Accounts** — Welcome gate with Continue with Google, Create account, Log in with Forgot password, or Continue without an account. Signed in users stay signed in; guest mode is per visit only. Profile editor with picture, display name, password reset and sign out.
- **History** — added items and built lists are saved in Settings for one tap reuse, with a clear history control.
- **Demo data** — a seeded demo list, clearly labelled DEMO, clearable in Settings.
- **Honest AI modes** — built lists are labelled LIVE AI when the hosted service answers and DEMO when the on-device demo builder answers. Prices are friendly estimates.

## Live web link

Live link coming soon (Vercel deploy is a publish step). The web build is produced with `npx expo export --platform web` and served from `dist` with clean URLs.

## Design

The design lives in [DESIGN.md](DESIGN.md): the "aisle lanes" identity (ink navy #1B2A4A + vivid tangerine #FF7A1A on cool paper #F4F6FA, Manrope display type, flat navy bottom tab bar, basket filling refresh motif), tokens, the full screen inventory, the transition plan, and per screen quality and distinctness scores.

Figma: the design was specified in DESIGN.md for this build (Figma file creation is a publish step); DESIGN.md is the source of truth.

## How to run

### App (Android / iOS / web)

```bash
npm install
npm run start        # Expo dev server
npm run web          # web in the browser
npm run android      # Android (Expo Go or a dev build)
```

iOS runs via Expo Go or the live web app; there is no App Store publication. Android APK builds use the preview profile in `eas.json` or the GitHub Actions workflow in `.github/workflows/build-apk.yml`.

### Backend (Java, Spring Boot)

```bash
cd backend
./mvnw test          # tests
./mvnw package       # builds the jar
GEMINI_API_KEY=your-key java -jar target/listwise-backend-1.0.0.jar
```

The backend serves `POST /api/build-list` with `{ "description": "taco night for 4", "people": 4 }` and returns items grouped by aisle with quantities, estimated prices, a note, a total, and a `source` of `live` or `demo`. Without `GEMINI_API_KEY` it answers in honest demo mode. The key is server side only and never appears in app code or this repo.

### Firebase (accounts)

No Firebase project exists for ListWise yet (the account is at its project limit), so the app ships with `TODO-LISTWISE` placeholder config and `firebaseConfigured=false`, and runs fully in local and guest mode. To wire accounts: create a Firebase project, enable Email/Password and Google sign in (email link OFF), publish `firestore.rules` (owner only access under `users/{uid}`), register the web app, paste the web config into `lib/firebase.ts` and `lib/firebase.native.ts`, and set `firebaseConfigured=true` in `lib/config.ts`.

## Tech stack

- React Native + Expo (SDK 58) + TypeScript — one codebase for Android, iOS and web (expo-router)
- Java 17 + Spring Boot 3.3.5 backend in `backend/` — Gemini `gemini-3.5-flash-lite` server side only via `GEMINI_API_KEY`
- On-device demo builder (TypeScript mirror of the Java rules) for offline use
- Firebase Authentication + Firestore (code complete, project pending) with a platform split module: scoped `@firebase/*` packages on native with React Native persistence, umbrella imports on web
- Manrope via `@expo-google-fonts/manrope`, Reanimated spring presses, expo-haptics, expo-blur glass, expo-linear-gradient
- Responsive breakpoints: phones under 600dp, large phones and folded foldables 600 to 840, tablets and unfolded foldables 840 to 1280 (two pane), desktop 1280 and up

## License

MIT License — Copyright (c) 2026 Aryanmouli Cherupalli. See [LICENSE](LICENSE).

© Aryanmouli Cherupalli

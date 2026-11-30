# PageScore Listen

A blind rating app for the listening rounds of **PageScore**, a bachelor's thesis on generating ambient music for reading.
Course project for AP5PM (Ionic + Angular + Capacitor), 2026.

| Login | Rounds | Round | Results | About |
|---|---|---|---|---|
| ![](docs/screenshots/login.png) | ![](docs/screenshots/rounds.png) | ![](docs/screenshots/round.png) | ![](docs/screenshots/results.png) | ![](docs/screenshots/about.png) |

## Download
Android: download `pagescore-listen-v1.0.apk` from the
[latest release](https://github.com/Motorwagenn/pagescore-listen/releases/latest) and open it on the phone
(Android asks you to allow installing apps from that source). It is a debug build, not meant for Google Play.

## What it does
- Lists listening rounds and plays their clips, grouped by mood.
- For each clip you mark whether it **fits** the mood and its **quality** (good / ok / bad).
- Ratings are saved per user in the cloud and listed under **Results**.
- **Blind:** the app only sees clip numbers and moods, never which prompt made a clip.

## How the data flows
- **Rounds in:** rounds live in this repository (`rounds/`). The app loads them through the **GitHub REST API**
  (`api.github.com/repos/.../contents/rounds`), and clips stream from `raw.githubusercontent.com`.
  A new round is a folder in `rounds/` plus an entry in `rounds/index.json`, pushed to `main`; no new app build.
- **Ratings out:** after login (**Firebase Authentication**; create an account in the app with email and password), ratings are stored in **Cloud Firestore** under
  `users/<uid>/ratings`. A local Firestore cache keeps them available offline and syncs when back online.

## Tech
Ionic 9, Angular 22 (standalone components, signals), Capacitor 8 (Android), Firebase 12 (Auth, Firestore).

## Project structure
- `src/app/services/`: `RoundService` (GitHub REST), `RatingService` (Firestore), `FirebaseAuthService` (login)
- `src/app/models/`: data interfaces (`RoundInfo`, `Round`, `MoodGroup`, `Clip`, `ClipRating`)
- `src/app/rounds`, `round-detail`, `results`, `about`: pages; `tabs/`: navigation
- `rounds/`: the listening rounds (`index.json` + one folder per round)

## Run it
Needs Node.js and the Ionic CLI (`npm install -g @ionic/cli`).
```
npm install
ionic serve                  # browser
ionic build
npx cap sync android
npx cap open android         # then Run in Android Studio
npm run test:unit            # unit tests (Vitest)
npx ng lint                  # ESLint
```

## Security
The Firebase web config in `src/environments/` is public by design. Data is protected by Firestore security rules
(set in the Firebase console): each user can only read and write their own `users/<uid>/ratings`.

## Known limitations
- Logging in for the first time needs internet.
- Rounds and clips are loaded online from GitHub; clips that were never played can't be played offline.
- The GitHub API allows 60 requests per hour without a token.
- If GitHub refuses a request (no internet, or the limit above), the page stays empty without an error message.
- Sound on a real Android phone is untested (no device; the emulator's audio distorts, the browser plays clean).
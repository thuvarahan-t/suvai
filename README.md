# Suvai

Suvai is a React Native recipe discovery app for the IN3210 assignment. Discover opens with dishes from India and Sri Lanka, including Chicken Kottu Roti, Sri Lankan Dhal Curry, Coconut Hoppers, and Fish Ambul Thiyal. Sign in with the public DummyJSON demo account to search recipes, open their ingredients and method, and save them to Favourites.

The assigned domain is **Food & Recipes** and the twist is **Smart search**. To see the twist, select **Chicken**, search for `teriyaki`, then try `zzzxxyy` and choose **Clear filters**. Swipe left on a saved recipe to see the Reanimated interaction.

The signed Android APK includes `arm64-v8a` and `x86_64` builds and declares Android API 24 as its minimum. [Download the latest Suvai release](https://github.com/thuvarahan-t/suvai/releases/latest)

## Run locally

1. Install Node.js 22.11 or later and the React Native native toolchain. For Android, install JDK 21, Android SDK Platform and Build-Tools 37, NDK 27.1.12297006 and CMake 3.22.1. For iOS, use macOS with Xcode 16.1 or later and CocoaPods. [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment)
2. Clone this repository and run `npm ci`.
3. Start Metro with `npm start`. In a second terminal, run `npm run android` with a device or emulator connected. On macOS, run `bundle install`, `cd ios && bundle exec pod install`, then `npm run ios` from the repository root.
4. Select **Sign in → Use demo account → Sign in**. The demo profile displays **Thuvarahan**, `@thuvarahan`, and `thuvarahan@example.com` with a fictional sample portrait. The public DummyJSON credentials are `emilys` and `emilyspass`. **Create account** sends sample details to the simulated registration endpoint and takes you back to sign in with the demo account. [DummyJSON authentication](https://dummyjson.com/docs/auth)

Use `npx tsc --noEmit`, `npm run lint` and `npm test` to verify changes. Run `npx prettier --check .` to check formatting. The tests cover form validation and registration, favourites across account switches, debouncing, recipe API responses, and shared controls.

## Screens

| Login                                                                                             | Discover                                                                                                | Details                                                                                                        | Favourites                                                                                                  | Smart search                                                                                                   |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/login.png" alt="Suvai login with the demo account button" width="155"> | <img src="docs/screenshots/home.png" alt="Discover recipes with search and category chips" width="155"> | <img src="docs/screenshots/details.png" alt="Recipe details with the Ingredients and Method tabs" width="155"> | <img src="docs/screenshots/favourites.png" alt="Favourites with a saved recipe and swipe hint" width="155"> | <img src="docs/screenshots/search.png" alt="Search results for the selected category and keyword" width="155"> |

The screenshots come from the signed Android 1.1.1 build. Discover was also checked at a compact 360 × 640 dp viewport. [Compact Discover screenshot](docs/screenshots/home-small.png) · [Smart search empty state](docs/screenshots/search-empty.png)

## Architecture

| Directory                        | Responsibility                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app`                        | Sets up providers, Redux, persistence listeners and typed navigators. The auth gate reads Keychain on launch.                         |
| `src/features/auth`              | Validates input with React Hook Form and Zod, calls DummyJSON, and stores the session in Keychain or Android Keystore-backed storage. |
| `src/features/recipes`           | Combines TheMealDB with four bundled Sri Lankan recipes, debounces searches, applies category filters, and loads details on demand.   |
| `src/features/favourites`        | Stores saved recipe summaries in Redux and persists each user's list to MMKV. Gesture Handler and Reanimated drive swipe and removal. |
| `src/features/profile`           | Displays the signed-in user, links to favourites and clears the secure session on logout.                                             |
| `src/components` and `src/theme` | Share controls, Feather icons, accessibility defaults and design tokens.                                                              |

## Key decisions

1. **Reuse recipes between screens.** RTK Query shares the featured response between Welcome and Discover. Welcome uses bundled recipes while that request loads, and Discover handles loading, errors and retry through the query state. The regular Redux slices hold the profile and saved recipes because those change through user actions across tabs.
2. **Apply category filters to the settled search.** The field shows every keystroke immediately. Only the keyword that has settled for 450 ms reaches the query, so typing `teriyaki` in one burst creates one search entry. Changing a chip applies immediately to the settled term. Name matches carry their category, while compact ingredient matches can be checked against category IDs. **Clear filters** resets the term and chip together. [TheMealDB API](https://www.themealdb.com/api.php)
3. **Keep each account's saved list available after restart.** Native secure storage holds the session. MMKV holds a separate list of recipe summaries for each account so the app can load Favourites without fetching the recipes again. On logout, the app clears the session and visible favourites. Signing back in reloads that account's saved list.
4. **Open Details by recipe ID from either tab.** Discover and Favourites both pass `mealId`. Details loads its own ingredient and method data, even when the saved summary is older. The favourite button and Discover heart update the same Redux slice, so their state stays in sync.

The [demo script](docs/DEMO_SCRIPT.md) follows the assignment's app flow and technical walkthrough. See [AI usage](AI_USAGE.md) and the [development plan](PLAN.md) for implementation history.

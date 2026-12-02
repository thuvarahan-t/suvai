# Suvai

Suvai is a React Native recipe discovery app for the IN3210 assignment. Discover opens with dishes from India and Sri Lanka, including Chicken Kottu Roti, Sri Lankan Dhal Curry, Coconut Hoppers, and Fish Ambul Thiyal. Sign in with the public DummyJSON demo account to search recipes, open their ingredients and method, and save them to Favourites.

The signed Android APK includes `arm64-v8a` and `x86_64` builds and declares Android API 24 as its minimum. [Download the latest Suvai release](https://github.com/thuvarahan-t/suvai/releases/latest)

## Run locally

1. Install Node.js 22.11 or later and the React Native native toolchain. For Android, install JDK 21, Android SDK Platform and Build-Tools 37, NDK 27.1.12297006 and CMake 3.22.1. For iOS, use macOS with Xcode and CocoaPods. [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment)
2. Clone this repository and run `npm ci`.
3. Start Metro with `npm start`. In a second terminal, run `npm run android` with a device or emulator connected. On macOS, run `bundle install`, `cd ios && bundle exec pod install`, then `npm run ios` from the repository root.
4. Select **Sign in → Use demo account → Sign in**. The demo profile displays **Thuvarahan**, `@thuvarahan`, and `thuvarahan@example.com` with a fictional sample portrait. The DummyJSON username is `emilys` and the password is `emilyspass`. Create account exercises DummyJSON's simulated registration and sends you back to sign in. [DummyJSON authentication](https://dummyjson.com/docs/auth)

Use `npx tsc --noEmit`, `npm run lint` and `npm test` to verify changes. Run `npx prettier --check .` to check formatting.

## Screens

| Login                                                                                             | Discover                                                                                                | Details                                                                                                        | Favourites                                                                                                  | Smart search                                                                                                   |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/login.png" alt="Suvai login with the demo account button" width="155"> | <img src="docs/screenshots/home.png" alt="Discover recipes with search and category chips" width="155"> | <img src="docs/screenshots/details.png" alt="Recipe details with the Ingredients and Method tabs" width="155"> | <img src="docs/screenshots/favourites.png" alt="Favourites with a saved recipe and swipe hint" width="155"> | <img src="docs/screenshots/search.png" alt="Search results for the selected category and keyword" width="155"> |

The screenshots come from the signed Android 1.0.0 build. The Discover layout was also checked at a compact 375 × 667 dp viewport. [Compact Discover screenshot](docs/screenshots/home-small.png)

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

1. **RTK Query owns server data.** Discover, Welcome and Details can reuse cached request results, with loading, errors and retries handled by their query hooks. Redux slices track the signed-in profile and saved recipes because UI on multiple tabs edits or reads that state.
2. **Search waits for typing to settle.** The input updates immediately and the query waits 450 ms. A category change applies immediately to the settled query. Results must match the selected category, and the clear action resets the search and chip together. [TheMealDB API](https://www.themealdb.com/api.php)
3. **Credentials and favourites have different storage needs.** Keychain holds the session token and profile. MMKV holds a compact list of saved recipe summaries per account so the Favourites tab can render immediately after a restart. Logging out clears the session and visible state. The same user can sign in again to recover their saved list.
4. **Details accepts one route argument.** Passing `mealId` lets Discover and Favourites open the same detail component. The recipe query loads the latest ingredient and method fields, and the favourite toggle updates the same slice as the Discover heart.

The [demo script](docs/DEMO_SCRIPT.md) follows the assignment's app flow and technical walkthrough. See [AI usage](AI_USAGE.md) and the [development plan](PLAN.md) for implementation history.

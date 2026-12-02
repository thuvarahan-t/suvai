# Suvai demo script

Target runtime is 2 minutes 55 seconds. Start with Suvai on **Welcome**. Open the source files listed below in your editor so you can switch between them during the recording. Narrate the decisions in your own words.

## 0:00–1:00 · App flow

| Time      | Show on screen                                                                                                                  | Narration cue                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:10 | Tap **Sign in**, then **Use demo account** and **Sign in**.                                                                     | “Suvai is my Food & Recipes discovery app. I use the public DummyJSON demo account to sign in.”                                                          |
| 0:10–0:25 | Show Discover, open a recipe and switch from **Ingredients** to **Method**.                                                     | “Discover gets recipes from TheMealDB. The details screen loads the full recipe and shows its ingredients and cooking steps.”                            |
| 0:25–0:40 | Tap **Add to Favourites**. Return to Discover, open **Favourites**, close the app from recent apps and reopen it.               | “The heart animates and the badge updates. After I close the app and reopen it, the saved recipe is still there.”                                        |
| 0:40–1:00 | Return to Discover, select **Chicken**, and type **teriyaki**. Replace the search with **zzzxxyy**, then tap **Clear filters**. | “My twist is smart search. The chip filters the debounced keyword. An unmatched search explains what happened and gives me a way to clear both filters.” |

## 1:00–2:55 · Technical walkthrough

| Time      | Open in editor                                                                                                            | Explain                                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1:00–1:20 | `src/app/navigation/RootNavigator.tsx`, `src/app/navigation/types.ts`                                                     | The Keychain check chooses the auth flow or app tabs. The Discover stack accepts only `mealId` for Details.                                                                        |
| 1:20–1:42 | `src/features/auth/schema.ts`, `src/features/auth/api.ts`, `src/features/auth/session.ts`                                 | Zod validates the React Hook Form fields. The login mutation stores the token in native Keychain or Keystore and passes the profile to Redux. DummyJSON registration is simulated. |
| 1:42–2:04 | `src/app/store.ts`, `src/features/favourites/storage.ts`                                                                  | RTK Query caches API state. The listener loads and writes the current account's favourites using MMKV. Reanimated and Gesture Handler drive the swipe row.                         |
| 2:04–2:37 | `src/features/recipes/hooks/useDebounce.ts`, `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/api.ts` | Walk through immediate input state, the 450 ms timer, the query key, category filtering and the clear empty state. Show the Details endpoint's `lookup.php` request.               |
| 2:37–2:55 | Jest output and the validation, favourites and debounce tests.                                                            | “I verify the form rules, that favourites toggle correctly, and that obsolete debounce timers never fire. Component tests exercise the action button and selected category.”       |

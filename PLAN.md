# Suvai assignment plan

## 1. Project setup and theme

- [x] Initialize Git and create the public `rasa-recipes` repository. (Git history)
- [x] Generate the React Native CLI TypeScript app as Suvai. Configure strict checks, ESLint, Prettier, Jest and native libraries. (Code quality)
- [x] Centralize theme tokens and configure Feather icons. (UI/UX)
- [x] Push `main` and push each completed feature group. (Git history)

## 2. Core components

- [x] Implement Button, TextField, Chip, Skeleton, EmptyState, ErrorState, Toast and ScreenHeader. (UI/UX)

## 3. Navigation

- [x] Add the separate auth stack, Discover/Favourites/Profile tabs, and a typed Discover-to-Details route with `mealId`. Restore the session before choosing a stack. (Navigation, authentication)

## 4. Authentication

- [x] Build Welcome, Login and Register from the supplied design. Add React Hook Form, Zod, DummyJSON login and simulated registration, Keychain session storage and logout. (Authentication, UI/UX)

## 5. Discover

- [x] Fetch TheMealDB recipes through RTK Query. Render cards, loading, retry, empty and pull-to-refresh states. (API integration)

## 6. Smart search

- [x] Apply a 450 ms debounce, category chips, progress feedback, a clear action and a recoverable no-results state. (Twist)

## 7. Details

- [x] Fetch by `mealId`. Add hero image, ingredients, method and sticky favourite action. (API integration, UI/UX)

## 8. Favourites

- [x] Persist favourites with MMKV. Add saved list, count badge, removal and empty state. Verify saved recipes survive a restart. (State management and persistence)

## 9. Profile

- [x] Display account details, saved-recipes shortcut and logout. (Authentication, UI/UX)

## 10. Motion and layout

- [x] Implement animated hearts, swipe removal, card entrances, segmented control and skeleton shimmer. Check the layouts against the supplied prototype source and inspect small and large Android layouts. (UI/UX, Reanimated bonus)

## 11. Tests

- [x] Add at least three meaningful Jest unit tests for validation, favourites and debounce, plus React Native Testing Library component coverage. (Code quality)

## 12. Submission materials

- [x] Add README setup, architecture, state-management rationale, five app screenshots and at least three key decisions. (Git history, README and key decisions)
- [x] Add AI_USAGE.md with an accurate account of AI contributions and corrections. (AI disclosure)
- [x] Prepare the three-minute demo script and verify the flow for the narrated recording. (Demo video)
- [x] Verify the app flow and technical walkthrough in a narrated rehearsal under three minutes. (Demo video)
- [ ] Record the final submission walkthrough in the project owner's voice. (Demo video)

## 13. Android release

- [x] Build and verify a release APK and attach it to a GitHub release. (Submission)

## 14. Demo update

- [x] Display Thuvarahan for the demo account on new and restored sessions.
- [x] Publish the updated signed Android APK and verify its phone QR code.

## 15. Demo profile and regional recipes

- [x] Add a sample avatar, handle, and email to the demo profile.
- [x] Feature Indian and Sri Lankan dishes in Discover and verify search, details, and favourites.
- [x] Publish and verify the signed Android update.

## Progress log

- 2026-12-02 — Created the local Git repository and public GitHub remote. Recorded the assignment evaluation criteria before app development.
- 2026-12-02 — Generated the native Suvai project and configured TypeScript, Jest, linting and native dependencies.
- 2026-12-02 — Pushed main and added the shared colour, type, spacing, size and radius tokens with Feather.
- 2026-12-02 — Added shared controls, form feedback, skeleton shimmer and toast.
- 2026-12-02 — Added DummyJSON authentication, Zod rules, Keychain storage and schema tests.
- 2026-12-02 — Added TheMealDB queries, response mapping, debounce and search/retry tests.
- 2026-12-02 — Added the favourites reducer, per-account MMKV storage and reducer tests.
- 2026-12-02 — Wired Redux and API middleware, app providers, persistence listeners and route types.
- 2026-12-02 — Built the Suvai welcome collage, demo sign-in and simulated registration forms.
- 2026-12-02 — Built Discover with live recipe cards, category chips, debounced input, retry, refresh and empty-state recovery.
- 2026-12-02 — Built Details with ID-based requests, an ingredient and method selector, and a sticky favourite action.
- 2026-12-02 — Added saved recipe rows, accessible removal, swipe gestures and empty-state navigation.
- 2026-12-02 — Added the account view, favourites shortcut and secure logout.
- 2026-12-02 — Added React Native Testing Library coverage. The integrated suite includes 16 passing tests.
- 2026-12-02 — Connected the signed-in and signed-out navigators. Both recipe entry points use the ID-only Details screen and preserve their own back stack.
- 2026-12-02 — Stabilized the tab-bar renderer and made warnings fail the lint check.
- 2026-12-02 — Announced Discover loading to screen readers and aligned the detail hero zoom with the reference.
- 2026-12-02 — Wrote the AI disclosure and timed demo script with the corresponding source files.
- 2026-12-02 — Fixed the Android release bundler's Zod namespace export transform while keeping the Worklets plugin last.
- 2026-12-02 — Verified the signed build's demo login, live recipes, recipe details, favourites after a cold restart, swipe removal and combined smart search. Captured the five README screens and demo footage.
- 2026-12-02 — Verified compact and large Android layouts, secure logout after a cold restart and the simulated registration redirect. Rendered the 2:55 demo with real emulator footage and labeled AI narration.
- 2026-12-03 — Published the signed arm64 and x86_64 APK as GitHub release v1.0.0 and matched the uploaded file's SHA-256 to the verified local APK.
- 2026-12-03 — Updated the demo display name to Thuvarahan for fresh sign-ins and saved sessions. Added regression coverage and bumped Android to v1.0.1.
- 2026-12-03 — Verified the name on the emulator after upgrading and signing in again, then published the signed Android v1.0.1 APK. Confirmed the QR decodes to the public download.
- 2026-12-03 — Renamed the GitHub repository to `suvai`, updated the local remote and release links, and verified the APK and phone QR at the new URL.
- 2026-12-03 — Added a fictional demo portrait, `@thuvarahan`, and `thuvarahan@example.com` to the demo profile.
- 2026-12-03 — Featured live Indian dishes and four bundled Sri Lankan recipes in Discover and Welcome. Added coverage for featured ordering, recipe details, and Sri Lankan search.
- 2026-12-03 — Verified the updated profile, featured Indian and Sri Lankan dishes, filtered search, and bundled photos in Details and Favourites on Android. Published the signed v1.1.0 APK and verified the QR's stable download URL.
- 2026-12-04 — Clarified practice registration, added ingredient-search captions, and tested favourites across account switches. All 25 Jest tests passed. Built and signed Android v1.1.1 and updated the submission notes and walkthrough script.
- 2026-12-04 — Verified demo sign-in, live recipe details, favourites after a cold restart, combined search and empty-state recovery on the signed v1.1.1 APK. Updated the submission screenshots.
